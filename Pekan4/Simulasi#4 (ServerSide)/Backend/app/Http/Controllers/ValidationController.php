<?php

namespace App\Http\Controllers;

use App\Http\Requests\ValidationRequest;
use App\Models\Validation;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(ValidationRequest $request) {
        $user = $request->user();

        
        $validation = Validation::create([
            'user_id' => $user->id,
            'job_category_id' => $request->job_category_id,
            'work_experience' => $request->work_experience,
            'job_position' => $request->job_position,
            'reason_accepted' => $request->reason_accepted,
        ]);
        // if ($validation->user_id->exists()) {
        //     return response()->json([
        //         "status"=> "error",
        //         "message" => "Validation request can only be submitted once"
        //     ]);
        // }

        return response()->json([
            'status' => 'success',
            'message' => 'Validation request submitted successfully',
            'data' => [
                'validation' => $validation,
            ],
        ], 201);

    }

    public function show(Request $request) {
        $validation = Validation::with(['jobCategory', 'validator:id,name,role'])->where('user_id', $request->user()->id)->first();
        // $validation = $request->user()->validation()->get();

        return response()->json([
            'status' => 'succes',
            'message' => 'Validation retrieved successfully',
            'data' => [
                'validation' => $validation,
            ]
        ]);
    }
}
