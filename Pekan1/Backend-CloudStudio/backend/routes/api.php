<?php

use App\Http\Controllers\AuditorController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ValidationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {

    });
    
Route::prefix('v1')->group(function () {
    Route::post('/auth/register', [AuthController::class, 'register']);
    
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::middleware('role:developer')->group(function () {
            Route::post('/validation', [ValidationController::class, 'store']);
            Route::get('/validations', [ValidationController::class, 'index']);
        });

        Route::middleware('role:auditor')->group(function () {
            Route::put('/validations/{id}/review', [AuditorController::class, 'update']);
        });
    });
});
