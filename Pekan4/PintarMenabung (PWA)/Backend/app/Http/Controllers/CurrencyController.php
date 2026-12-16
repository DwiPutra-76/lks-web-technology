<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use Illuminate\Http\Request;

class CurrencyController extends Controller
{
    public function show() {
        $currencies = Currency::get();

        return response()->json([
            // 'status' => 'success',
            'message' => 'Get all currencies successful',
            'data' => [
                $currencies,
            ],
        ], 200);
    }
}
