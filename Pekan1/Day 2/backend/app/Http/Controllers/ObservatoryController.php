<?php

namespace App\Http\Controllers;

use App\Models\ObservatorySlot;
use Illuminate\Http\Request;

class ObservatoryController extends Controller
{
    public function index(Request $request) {
        $obs = ObservatorySlot::query()
        ->with('telescope')
        ->when($request->search, function ($q, $search) {
            return $q->where('event_name', 'like', "%{$search}%");
        })
        // ->when($request->type, fn ($q, $type) => $q->where('type', $type))
        ->when($request->min_price, fn($q, $min) => $q->where('price_per_slot', '>=', $min))
        ->when($request->max_price, fn($q, $max) => $q->where('price_per_slot', '<=', $max))->get();

        return response()->json($obs);
    }
}
