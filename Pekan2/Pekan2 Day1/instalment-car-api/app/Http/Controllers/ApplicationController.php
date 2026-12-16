<?php

namespace App\Http\Controllers;

use App\Http\Requests\ApplicationRequest;
use App\Models\AvailableMonth;
use App\Models\InstallmentApplySociety;
use App\Models\InstallmentApplyStatus;
use App\Models\Validation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApplicationController extends Controller
{
    public function store(ApplicationRequest $request) {
        $society = $request->user();

        $validation = Validation::where('society_id', $society->id)->first();
        if (!$validation || $validation->status !== 'accepted') {
            return response()->json([
                'message' => 'Your data validator must be accepted by validator before'
            ], 401);
        }

        if (InstallmentApplySociety::where('society_id', $society->id)->exists()) {
            return response()->json([
                'message' => 'Application for a instalment can only be once'
            ], 401);
        }

        return DB::transaction(function () use ($request, $society) {
            $month = AvailableMonth::where('installment_id', $request->instalment_id)->where('month', $request->months)->first();

            $apply = InstallmentApplySociety::create([
                'society_id' => $society->id,
                'installment_id' => $request->instalment_id,
                'available_month_id' => $month?->id,
                'date' => now()->toDateString(),
                'notes' => $request->notes,
            ]);

            InstallmentApplyStatus::create([
                'society_id' => $society->id,
                'installment_id' => $request->instalment_id,
                'available_month_id' => $month?->id,
                'installment_apply_societies_id' => $apply->id,
                'date' => now()->toDateString(),
                'status' => 'pending',
            ]);

            return response()->json([
                'message' => 'Applying for Instalment successful'
            ], 200);
        });
    }

    public function index(Request $request)
    {
        $applications = InstallmentApplySociety::with(['installment.brand', 'availableMonth', 'status'])->where('society_id', $request->user()->id)
        ->get();

        return response()->json([
            'instalments' => $applications
        ], 200);
    }
}