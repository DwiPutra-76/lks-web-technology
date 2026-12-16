<?php

namespace App\Http\Controllers;

use App\Http\Requests\TransactionRequest;
use App\Models\Category;
use App\Models\Transaction;
use App\Models\Wallet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    public function store(TransactionRequest $request) {
        // $user = $request->user();
        // $transaction = Transaction::with(['wallets', 'categories']);
        $wallet = Wallet::findOrFail($request->wallet_id);
        abort_if($wallet->user_id !== $request->user()->id, 403);

        $category = Category::findOrFail($request->category_id);

        $transaction = DB::transaction(function () use ($request, $wallet, $category) {

            $transaction = Transaction::create([
                'user_id' => $request->user()->id,
                'category_id' => $request->category_id,
                'wallet_id' => $request->wallet_id,
                'amount' => $request->amount,
                'date' => $request->date,
                'note' => $request->note,
            ]);

            if ($category->type !== 'income') {
                $wallet->decrement('balance', $request->amount);
            } else {
                $wallet->increment('balance', $request->amount);
            }
            return $transaction;
        });
        


        return response()->json([
            'status' => 'success',
            'message' => 'Transaction added successful',
            'data' => $transaction,
        ], 201);
    }

    public function destroy(Request $request, $id) {
        $transaction = Transaction::findOrFail($id);

        abort_if($transaction->user_id !== $request->user()->id, 403);

        $transaction->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Transaction deleted successful',
        ], 200);
    }

    public function index(Request $request) {
        $validated = $request->validate([
            'page' => 'nullable|integer|min:1',
            'per_page' => 'nullable|integer|min:1',
            'month' => 'nullable|integer|between:1,12',
            'year' => 'nullable|integer',
        ]);
        $query = Transaction::with(['wallet', 'category'])->where('user_id', $request->user()->id)
        ->orderBy('date', 'desc')->orderBy('id', 'desc');

        $query->when($request->filled('month'), function ($q) use ($request) {
            $q->whereMonth('date', $request->month);
        })
        ->when($request->filled('year'), function ($q) use ($request) {
            $q->whereYear('date', $request->year);
        });
        $transaction = $query->paginate($request->input('per_page', 25));

        return response()->json($transaction);
    }
}
