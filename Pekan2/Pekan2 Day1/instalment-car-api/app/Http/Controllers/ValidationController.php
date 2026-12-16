<?php

namespace App\Http\Controllers;

use App\Http\Requests\ValidationRequest;
use App\Models\Validation;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(ValidationRequest $request) {
        $society = $request->user();

        $existVal = Validation::where('society_id', $society->id)->first();

        if ($existVal) {
            return response()->json([
                'status' => false,
                'message' => 'Validation request can only be submitted once.'
            ], 401);
        }

        $validation = Validation::create(array_merge(
            ['society_id' => $society->id],
            $request->validated(),
            ['status' => 'pending']
        ));

        return response()->json([
            'status' => true,
            'message' => 'Request data validation sent successful',
            'data' => $validation,
        ], 201);
    }

    public function index(Request $request) {
         $society = $request->user();

         $validation = Validation::with('validator:id,name')->where('society_id', $society->id)->first();

         return response()->json([
            'status' => true,
            'message' => 'Get all validation data successful',
            'data' => $validation,
         ], 200);
    }
}
