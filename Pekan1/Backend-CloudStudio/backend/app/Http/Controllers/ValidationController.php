<?php

namespace App\Http\Controllers;

use App\Http\Requests\ValidationRequest;
use Illuminate\Http\Request;
use App\Models\Validation;

class ValidationController extends Controller
{
    public function store(ValidationRequest $request) {
        $developer = $request->user();

        $already = Validation::where('developer_id', $developer->id)->exists();

        if ($already) {
            return response()->json([
                'message' => 'A validation request has already been submitted and is either pending or already approved'
            ], 400);
        }

        Validation::create([
            'developer_id' => $request->user()->id,
            'github_url' => $request->github_url,
            'tech_stack' => $request->tech_stack,
            'monthly_income' => $request->monthly_income
        ]);

        return response()->json([
            'message' => 'Request data validation sent successful'
        ], 200);
    }

    public function index(Request $request) {
        $validation = Validation::where('developer_id', $request->user()->id)->first();

        return response()->json(['validation' => $validation ? [
            'id' => $validation->id,
            'status' => 'pending',
            'github_url' => $validation->github_url,
            'tech_stack' => $validation->tech_stack,
            'monthly_income' => $validation->monthly_income,
            'auditor_notes' => $validation->auditor_notes,
            'auditor' => $validation->auditor,
        ] : []], 200);
    }
}
