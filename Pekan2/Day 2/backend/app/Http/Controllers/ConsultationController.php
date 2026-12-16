<?php

namespace App\Http\Controllers;

use App\Http\Requests\ConsultationRequest;
use Illuminate\Http\Request;
use App\Models\Consultation;

class ConsultationController extends Controller
{
    public function store(ConsultationRequest $request) {
        $society = $request->user();

        $already = Consultation::where('society_id', $society->id)->exists();

        if ($already) {
            return response()->json(['message' => 'Consultation already exists']);
        }

        Consultation::create([
            'society_id' => $request->user()->id,
            'status' => 'accepted',
            'disease_history' => $request->disease_history,
            'current_symptoms' => $request->current_symptoms,
        ]);

        return response()->json(['message' => 'Request consultation sent successful'], 200);
    }

    public function show(Request $request) {
        $consultation = Consultation::with('medical')->where('society_id', $request->user()->id)->first();

        if (!$consultation) {
            return response()->json(['consultation' => null], 200);
        }

        return response()->json([
            'consultation' => [
                'id' => $consultation->id,
                'status' => $consultation->status,
                'disease_history' => $consultation->disease_history,
                'current_symptoms' => $consultation->current_symptoms,
                'doctor_notes' => $consultation->doctor_notes,
                'doctor' => $consultation->doctor,
            ]
        ], 200);
    }
}
