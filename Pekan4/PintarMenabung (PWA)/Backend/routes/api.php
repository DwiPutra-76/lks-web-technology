<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CurrencyController;
use App\Http\Controllers\Reportcontroller;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\WalletController;
use App\Models\Category;
use App\Models\Currency;
use App\Models\Wallet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/auth/register', [AuthController::class, 'regis']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::get('/currencies', [CurrencyController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'show']);

    Route::post('/wallets', [WalletController::class, 'store']);
    Route::get('/wallets', [WalletController::class, 'show']);
    Route::get('/wallets/{id}', [WalletController::class, 'byId']);
    Route::put('/wallets/{id}', [WalletController::class, 'update']);
    Route::delete('/wallets/{id}', [WalletController::class, 'destroy']);
    Route::post('/wallets/transfer', [WalletController::class, 'transfer']);
    // Route::delete(('/wallets/{id}', [WalletController::class, 'destroy']));

    Route::post('/transactions', [TransactionController::class, 'store']);
    Route::delete('/transactions/{id}', [TransactionController::class, 'destroy']);
    Route::get('/transactions', [TransactionController::class, 'index']);

    Route::get('/reports/summary-by-category/expense', [Reportcontroller::class, 'summaryExpense']);
    Route::get('/reports/summary-by-category/income', [Reportcontroller::class, 'summaryIncome']);
});
