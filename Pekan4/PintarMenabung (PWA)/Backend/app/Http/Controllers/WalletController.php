<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Wallet;
use App\Models\Transaction;
use App\Models\Category;
use App\Http\Requests\AddWalletRequest;

class WalletController extends Controller
{
    public function store(AddWalletRequest $request) {
        $wallet = $request->user()->wallets()->create([
            'name' => $request->name,
            'currency' => $request->currency
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet added successful',
            'data' => [
                $wallet,
            ],
        ], 201);
    }

    public function update(Request $request, $id) {
        $wallet = Wallet::findOrFail($id);
        abort_if($wallet->user_id !== $request->user()->id, 403);
        
        $validated = $request->validate([
            'name' => 'required'
        ]);


        $wallet->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet updated successful',
            'data' => $wallet,
        ]);

    }

    public function show(Request $request) {
        $wallet = $request->user()->wallets()->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Get all wallets successful',
            'data' => [
                'wallets' => $wallet
            ],
        ]);
    }

    public function byId(Request $request, $id) {
        $wallet = $request->user()->wallets()->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'message' => 'Get detail wallet successful',
            'data' => $wallet,
        ]);
    }

    public function destroy(Request $request, $id) {
        $wallet = Wallet::findOrFail($id);

        abort_if($wallet->user_id !== $request->user()->id, 403);

        $wallet->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet deleted successful'
        ]);
    }

    public function transfer(Request $request)
{
    $validated = $request->validate([
        'from_wallet_id' => ['required', 'integer', 'exists:wallets,id'],
        'to_wallet_id'   => ['required', 'integer', 'different:from_wallet_id', 'exists:wallets,id'],
        'amount'         => ['required', 'numeric', 'gt:0'],
        'date'           => ['required', 'date'],
        'note'           => ['nullable', 'string', 'max:255'],
    ]);

    $userId = $request->user()->id;
    $amount = (float) $validated['amount'];

    return DB::transaction(function () use ($validated, $userId, $amount) {
        $fromWallet = Wallet::where('id', $validated['from_wallet_id'])
            ->where('user_id', $userId)
            ->lockForUpdate()
            ->firstOrFail();

        $toWallet = Wallet::where('id', $validated['to_wallet_id'])
            ->where('user_id', $userId)
            ->lockForUpdate()
            ->firstOrFail();

        if ((float) $fromWallet->balance < $amount) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Saldo wallet asal tidak mencukupi.',
            ], 422);
        }

        $outCategory = Category::where('name', 'Transfer Keluar')->first();
        $inCategory  = Category::where('name', 'Transfer Masuk')->first();

        $fromWallet->decrement('balance', $amount);
        $toWallet->increment('balance', $amount);

        Transaction::create([
            'user_id'     => $userId,
            'wallet_id'   => $fromWallet->id,
            'category_id' => $outCategory?->id,
            'amount'      => $amount,
            'date'        => $validated['date'],
            'note'        => $validated['note'] ?: "Transfer ke {$toWallet->name}",
        ]);

        Transaction::create([
            'user_id'     => $userId,
            'wallet_id'   => $toWallet->id,
            'category_id' => $inCategory?->id,
            'amount'      => $amount,
            'date'        => $validated['date'],
            'note'        => $validated['note'] ?: "Transfer dari {$fromWallet->name}",
        ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'Transfer berhasil.',
            'data'    => [[
                'from_wallet' => $fromWallet->fresh(),
                'to_wallet'   => $toWallet->fresh(),
            ]],
        ], 201);
    });
}
}
