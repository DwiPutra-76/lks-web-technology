<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\InstallmentController;
use App\Http\Controllers\ValidationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApplySocietyController

Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);
    
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::post('/validation', [ValidationController::class, 'store']);

        Route::get('/validations', [ValidationController::class, 'index']);

        Route::get('/instalment_cars', [InstallmentController::class, 'index']);

        Route::get('/instalment_cars/{id}', [InstallmentController::class, 'show']);

        Route::post('/applications', [ApplySocietyController::class, 'store']);

        Route::get('/applications', [ApplySocietyController::class, 'index']);
    });
});



