<?php

namespace App\Http\Controllers;

use App\Http\Requests\ValidationRequest;
use App\Models\Validation;
use Illuminate\Http\Request;
use App\Models\Society;

class ValidationController extends Controller
{
    public function store(ValidationRequest $request) {
        $society = $request->user();
        $society = Society::where('login_tokens', $request->query('token'))->first();

        $already = Validation::where('society_id', $society->id)->exists();

        if ($already) {
            return response()->json([
                'message' => 'Validation Data is already exists'
            ], 401);
        }

        $validation = Validation::create([
            'society_id' => $society->id,
            'work_experience' => $request->work_experience,
            'job_category_id' => $request->job_category_id,
            'job_position' => $request->job_position,
            'reason_accepted' => $request->reason_accepted,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Request data validation sent successful'
        ], 200);
    }

    public function show(Request $request) {
        $society = $request->user();

        $validation = Validation::with('validator', 'jobCategory')->where('society_id', $society->id)->first();

        if (!$validation) {
            return response()->json([
                'validation' => null
            ], 200);
        }

        return response()->json([
            'validation' => [
                'id' => $validation->id,
                'status' => $validation->status === 'declined' ? 'rejected' : $validation->status,
                'work_experience' => $validation->work_experience,
                'job_category_id' => $validation->jobCategory?->job_category,
                'job_position' => $validation->job_position,
                'reason_accepted' => $validation->reason_accepted,
                'validator_notes' => $validation->validator_notes,
                'validator' => $validation->validator,
            ]
        ], 200);
    }
}
