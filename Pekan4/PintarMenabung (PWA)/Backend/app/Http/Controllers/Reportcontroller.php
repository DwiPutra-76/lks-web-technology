<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction;

class Reportcontroller extends Controller
{
     public function summaryExpense(Request $request)
    {
        $request->validate([
            'month' => 'nullable|integer|between:1,12',
            'year'  => 'nullable|integer',
        ]);

        $summary = Transaction::query()
            ->join('categories', 'categories.id', '=', 'transactions.category_id')
            ->where('transactions.user_id', $request->user()->id)
            ->where('categories.type', 'expense')
            ->when($request->filled('month'), fn ($q) => $q->whereMonth('transactions.date', $request->month))
            ->when($request->filled('year'), fn ($q) => $q->whereYear('transactions.date', $request->year))
            ->groupBy('categories.id', 'categories.name')
            ->selectRaw('categories.id as category_id, categories.name as category_name, SUM(transactions.amount) as total_amount')
            ->orderByDesc('total_amount')
            ->get()
            ->map(fn ($row) => [
                'category_id'   => $row->category_id,
                'category_name' => $row->category_name,
                'total_amount'  => (int) $row->total_amount,
            ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'Get summary by expense category successful',
            'data'    => [
                'summary' => $summary,
            ],
        ], 200);
    }

    public function summaryIncome(Request $request) {
        $request->validate([
            'month' => 'nullable|integer|between:1,12',
            'year'  => 'nullable|integer',
        ]);

        $summary = Transaction::query()
            ->join('categories', 'categories.id', '=', 'transactions.category_id')
            ->where('transactions.user_id', $request->user()->id)
            ->where('categories.type', 'income')
            ->when($request->filled('month'), fn ($q) => $q->whereMonth('transactions.date', $request->month))
            ->when($request->filled('year'), fn ($q) => $q->whereYear('transactions.date', $request->year))
            ->groupBy('categories.id', 'categories.name')
            ->selectRaw('categories.id as category_id, categories.name as category_name, SUM(transactions.amount) as total_amount')
            ->orderByDesc('total_amount')
            ->get()
            ->map(fn ($row) => [
                'category_id'   => $row->category_id,
                'category_name' => $row->category_name,
                'total_amount'  => (int) $row->total_amount,
            ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'Get summary by expense category successful',
            'data'    => [
                'summary' => $summary,
            ],
        ], 200);
    }
}
