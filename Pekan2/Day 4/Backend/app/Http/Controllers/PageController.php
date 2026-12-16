<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePageRequest;
use App\Http\Requests\UpdatePageRequest;
use App\Http\Resources\PageSectionResource;
use App\Traits\ApiHelpers;
use Illuminate\Http\Request;

class PageController extends Controller
{
    use ApiHelpers;

    public function index(Request $request) {
        $pages = $request->user()->pages()->get();
        return $this->success('Get all pages successful', ['pages' => $pages]);
    }

    public function store(StorePageRequest $request) {
        $page = $request->user()->pages()->create($request->validated());
        return $this->success('Page created successful', $page, 201);
    }

    public function show(Request $request, string $slug) {
        $page = $this->findOwnedPage($slug, $request->user());

        $sections = $page->sections()->with(['template.fields', 'values'])->get();

        $data = $page->toArray();
        $data['sections'] = PageSectionResource::collection($sections)->resolve();

        return $this->success('Get page successful', $data);
    }

    public function update(UpdatePageRequest $request, string $slug) {
        $page = $this->findOwnedPage($slug, $request->user());
        $page->update($request->validated());

        return $this->success('Page updated successful', $page->fresh());
    }

    public function destroy(Request $request, string $slug) {
        $page = $this->findOwnedPage($slug, $request->user());
        $page->delete();

        return $this->success('Page deleted successful');
    }
}
