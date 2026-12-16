<?php

namespace App\Http\Controllers;

use App\Models\Installment;
use Illuminate\Http\Request;

class InstalmentController extends Controller
{
    public function index(Request $request) {
        $installments = Installment::with(['brand:id,brand', 'availableMonths:instalment_id,month,description'])->get();

        return response()->json([
            'data' => $installments,
        ], 200);
    }

    public function show($id) {
        $installment = Installment::with(['brand:id,brand', 'availableMonths:id,instalment_id,month,description'])->find($id);

        if (!$installment) {
            return response()->json([
                'message' => 'Instalment car not found',
            ], 404);
        }

        return response()->json([
            'data' => $installment,
        ], 200);
    }
}
