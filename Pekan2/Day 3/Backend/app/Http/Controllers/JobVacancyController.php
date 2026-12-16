<?php

namespace App\Http\Controllers;

use App\Models\JobVacancy;
use App\Models\Society;
use Illuminate\Http\Request;
use App\Models\Validation;

class JobVacancyController extends Controller
{
    public function show(Request $request) {
        $society = Society::where('login_tokens', $request->query('token'))->first();
        $validation = Validation::where('society_id', $society->id)->first();

        if (!$validation) {
            return response()->json(['vacancies' => []], 200);
        }

        $vacancies = JobVacancy::with(['jobCategory', 'availablePositions'])->where('job_category_id', $validation->job_category_id)->get();

        $data = $vacancies->map(function ($vacancy) {
            return [
                'id' => $vacancy->id,
                'category' => [
                    'id' => $vacancy->jobCategory->id,
                    'job_category' => $vacancy->jobCategory->job_category,
                ],
                'company' => $vacancy->company,
                'address' => $vacancy->address,
                'description' => $vacancy->description,
                'available_position' => $vacancy->availablePositions->map(fn ($p) => [
                    'position' => $p->position,
                    'capacity' => $p->capacity,
                    'apply_capacity' => $p->apply_capacity,
                ]),
            ];
        });

        return response()->json(['vacancies' => $data], 200);
    }

    public function byId(Request $request, $id) {
        $vacancy = JobVacancy::with(['jobCategory', 'availablePositions' => fn ($q) => $q->withCount('applyPositions'),
        ])->find($id);

        if (!$vacancy) {
            return response()->json([
                'message' => 'Job Vacancy not found',
            ], 404);
        }

        return response()->json([
            'vacancy' =>  [
                'id' => $vacancy->id,
                'category' => [
                    'id' => $vacancy->jobCategory->id,
                    'job_category' => $vacancy->jobCategory->job_category,
                ],
                'company' => $vacancy->company,
                'address' => $vacancy->address,
                'description' => $vacancy->description,
                'available_position' => $vacancy->availablePositions->map(fn ($p) => [
                    'id' => $p->id,
                    'position' => $p->position,
                    'capacity' => $p->capacity,
                    'apply_capacity' => $p->apply_capacity,
                    'applied_count' => $p->apply_positions_count,
                ]),
            ]
        ], 200);
    }
}
