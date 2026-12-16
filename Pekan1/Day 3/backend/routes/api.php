<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\SpotController;
use App\Http\Controllers\VaccinationController;
use App\Http\Middleware\AuthMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware(AuthMiddleware::class)->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::post('/consultations', [ConsultationController::class, 'store']);
        Route::get('/consultations', [ConsultationController::class, 'index']);

        Route::get('/spots', [SpotController::class, 'getAll']);
        Route::get('/spots/{spot_id}', [SpotController::class, 'show']);

        Route::post('/vaccinations', [VaccinationController::class, 'registration']);
        Route::get('/vaccinations', [VaccinationController::class, 'show']);
    });
});