<?php

namespace App\Http\Controllers;

use App\Models\ApplySociety;
use App\Models\AvailablePosition;
use App\Models\JobApplyPosition;
use App\Models\Society;
use App\Models\Validation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\ApplicationRequest;

class ApplicationController extends Controller
{
    public function store(ApplicationRequest $request)
{
    $society = Society::where('login_tokens', $request->query('token'))->first();

    $validation = Validation::where('society_id', $society->id)->first();

    if (!$validation || $validation->status !== 'accepted') {
        return response()->json([
            'message' => 'Your data validator must be accepted by validator before',
        ], 401);
    }

    $already = ApplySociety::where('society_id', $society->id)
        ->where('job_vacancy_id', $request->vacancy_id)
        ->exists();

    if ($already) {
        return response()->json([
            'message' => 'Application for a job can only be once',
        ], 401);
    }

    $ids = array_unique($request->positions);

    $positions = AvailablePosition::where('job_vacancy_id', $request->vacancy_id)
        ->whereIn('id', $ids)
        ->withCount('applyPositions')
        ->get();

    if ($positions->count() !== count($ids)) {
        return response()->json([
            'message' => 'Invalid field',
            'errors'  => ['positions' => ['The selected position is invalid.']],
        ], 401);
    }

    foreach ($positions as $position) {
        if ($position->apply_positions_count >= $position->apply_capacity) {
            return response()->json([
                'message' => "Position {$position->position} has reached the maximum apply capacity",
            ], 401);
        }
    }

    DB::transaction(function () use ($request, $society, $positions) {
        $application = ApplySociety::create([
            'society_id'     => $society->id,
            'job_vacancy_id' => $request->vacancy_id,
            'notes'          => $request->notes,
            'date'           => now()->toDateString(),
        ]);

        foreach ($positions as $position) {
            JobApplyPosition::create([
                'date'                   => now()->toDateString(),
                'society_id'             => $society->id,
                'job_vacancy_id'         => $request->vacancy_id,
                'position_id'            => $position->id,
                'job_apply_societies_id' => $application->id,
                'status'                 => 'pending',
            ]);
        }
    });

    return response()->json([
        'message' => 'Applying for job successful',
    ], 200);
}

    public function show(Request $request)
    {
        $society = Society::where('login_tokens', $request->query('token'))->first();

        $applications = ApplySociety::with([
            'jobVacancy.jobCategory',
            'applyPositions.availablePosition',
        ])->where('society_id', $society->id)->get();

        $data = $applications->map(function ($application) {
            $vacancy = $application->jobVacancy;

            return [
                'id'       => $vacancy->id,
                'category' => [
                    'id'           => $vacancy->jobCategory?->id,
                    'job_category' => $vacancy->jobCategory?->job_category,
                ],
                'company'  => $vacancy->company,
                'address'  => $vacancy->address,
                'apply_date' => $application->date,
                'notes' => $application->notes,
                'position' => $application->applyPositions->map(fn ($ap) => [
                    'position'     => $ap->availablePosition->position,
                    'apply_status' => $ap->status,
                    'notes'        => $application->notes,
                ]),
            ];
        });

        return response()->json(['vacancies' => $data], 200);
    }
}