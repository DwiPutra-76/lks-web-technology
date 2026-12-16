<?php

namespace App\Http\Controllers;

use App\Http\Requests\ApplyRequest;
use App\Models\AvailableMonth;
use App\Models\InstallmentApplySociety;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApplySocietyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ApplyRequest $request)
    {
        $society = $request->user();

        $validation = $society->validation;
        if (!$validation || $validation->status !== 'accepted') {
            return response()->json([
                'message' => 'Your data validator must be accepted by validator before'
            ], 401);
        }

        if ($society->application()->exists()) {
            return response()->json([
                'message' => 'Application for a instalment can only be once'
            ], 401);
        }

        $month = AvailableMonth::where('installment_id', $request->installment_id)
        ->where('month', $request->month)
        ->first();

        if (!$month) {
            return response()->json(['message' => 'Invalid field'], 401);
        }

        DB::transaction(function () use ($request, $society, $month) {
            $apply = InstallmentApplySociety::create([
                'society_id' => $society->id,
                'installment_id' => $request->instalment_id,
                'months' => $request->months,
                'nominal' => $month->nominal,
                'notes' => $request->notes,
            ]);
        });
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
