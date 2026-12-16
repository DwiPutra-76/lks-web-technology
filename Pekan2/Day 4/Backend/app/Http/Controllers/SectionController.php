<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReorderSectionsRequest;
use App\Http\Requests\StoreSectionRequest;
use App\Http\Requests\UpdateSectionFieldsRequest;
use App\Http\Resources\PageSectionResource;
use App\Models\PageSection;
use App\Traits\ApiHelpers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Template;

class SectionController extends Controller
{
    use ApiHelpers;

    public function store(StoreSectionRequest $request, string $slug) {
        $page = $this->findOwnedPage($slug, $request->user());
        $template = Template::with('fields')->find($request->template_id);

        $section = DB::transaction(function () use ($request, $page, $template) {
            PageSection::where('page_id', $page->id)->where('position', '>=', $request->position)
            ->increment('position');

            $section = PageSection::create([
                'page_id' => $page->id,
                'template_id' => $template->id,
                'name' => $template->name,
                'position' => $request->position,
            ]);

            foreach ($section->template->fields as $field) {
                $section->values()->create([
                    'template_field_id' => $field->id,
                    'value' => null,
                ]);
            }
            return $section;
        });

        $section->load(['template.fields', 'values']);

        return $this->success('Section added successful', (new PageSectionResource($section))->resolve(), 201);
    }

    public function updateFields(UpdateSectionFieldsRequest $request, string $slug, int $sectionId) {
        $page = $this->findOwnedPage($slug, $request->user());

        $section = PageSection::where('page_id', $page->id)->find($sectionId);
        if (!$section) return $this->error('Not Found', 404);

        $allowed = $section->template->fields->pluck('id')->all();
        foreach ($request->fields as $i => $f) {
            if (!in_array($f['field_id'], $allowed)) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Invalid Field',
                    'errors' => ["fields.$i.field_id" => ['Field does not belong to this section']],
                ], 422);
            }
        }

        DB::transaction(function () use ($request, $section) {
            foreach ($request->fields as $f) {
                $section->values()->updateOrCreate(
                    ['template_field_id' => $f['field_id']],
                    ['value' => $f['value'] ?? null],
                );
            }
        });

        $section->load(['template.fields', 'values']);

        return $this->success('Section fields updated successful', (new PageSectionResource($section))->resolve());
    }

    public function reorder(ReorderSectionsRequest $request, string $slug) {
        $page = $this->findOwnedPage($slug, $request->user());

        $exixting = PageSection::where('page_id', $page->id)->pluck('id')->sort()->values()->all();
        $incoming = collect($request->sections)->sort()->values()->all();

        if ($exixting !== $incoming) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid Field',
                'errors' => ['section' => ['Must contain all section IDs of this page']],
            ], 422);
        }

        DB::transaction(function () use ($request, $page) {
            foreach ($request->sections as $index => $id) {
                PageSection::where('page_id', $page->id)->where('id', $id)->update(['position' => $index + 1]);
            }
        });

        return $this->success('Sections reorderd successful');
    }

    public function destroy(Request $request, string $slug, int $sectionId) {
        $page = $this->findOwnedPage($slug, $request->user());

        $section = PageSection::where('page_id', $page->id)->find($sectionId);
        if (!$section) return $this->error('Not Found', 404);
        
        DB::transaction(function () use ($section, $page) {
            $section->delete();

            $page->sections()->get()->each(fn ($s, $i) => $s->update(['position' => $i + 1]));
        });
        return $this->success('Section removed successful');
    }
}
