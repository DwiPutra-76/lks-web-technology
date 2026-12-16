<?php

namespace App\Http\Controllers;

use App\Http\Requests\AuditorRequest;
use App\Models\Validation;
use Illuminate\Http\Request;

class AuditorController extends Controller
{
    public function update(AuditorRequest $request, $id) {
        $validations = Validation::find($id);

        if (!$validations) {
        return response()->json([
            'message' => 'Validation not found',
        ], 404);
    }

        $validations->update([
            'status' => $request->status,
            'auditor_notes' =>  $request->auditor_notes,
            'auditor_id' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Validation status updated successfully',
        ], 200);
    }
}
