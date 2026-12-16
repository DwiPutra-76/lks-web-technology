<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Validation;
use App\Http\Requests\ValidationRequest;

class ValidationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $validation = Validation::with('validator')->where('society_id', $request->user()->id)->first();

        return response()->json(['validation' => $validation ? [
            'id' => $validation->id,
            'status' => $validation->status,
            'job' => $validation->job,
            'job_description' => $validation->job_description,
            'income' => $validation->income,
            'reason_accepted' => $validation->reason_accepted,
            'validator_notes' => $validation->validator_notes,
            'validator' => $validation->validator,
        ] : []], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ValidationRequest $request)
    {
        $society = $request->user();

        Validation::create([
            'society_id' => $society->id,
            'status' => 'pending',
            'job' => $request->job,
            'job_description' => $request->job_description,
            'income' => $request->income,
            'reason_accepted' => $request->reason_accepted,
        ]);

        return response()->json(['message' => 'Request data validation sent successful']);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
