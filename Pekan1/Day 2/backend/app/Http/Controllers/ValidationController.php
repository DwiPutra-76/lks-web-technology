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
        $validation = Validation::with('validator')->where('society_id', $request->user()->id)
        ->first();
        
        return response()->json(['validation' => $validation ? [
            'society_id' => $validation->id,
            'status' => $validation->status,
            'institution' => $validation->institution,
            'occupation' => $validation->occupation,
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
            'society_id' => $request->user()->id,
            'id' => $society->id,
            'status' => 'pending',
            'institution' => $request->institution,
            'occupation' => $request->occupation,
            'reason_accepted' => $request->reason_accepted,
        ]);

        return response()->json(['message' => 'Request data validation sent success full']);
    }
}