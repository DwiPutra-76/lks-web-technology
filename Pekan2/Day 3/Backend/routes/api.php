<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\JobVacancyController;
use App\Http\Controllers\ValidationController;
use App\Http\Middleware\AuthMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\JobCategoryController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware(AuthMiddleware::class)->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::post('/validations', [ValidationController::class, 'store']);
        Route::get('/validations', [ValidationController::class, 'show']);

        Route::get('/job_vacancies', [JobVacancyController::class, 'show']);
        Route::get('/job_vacancies/{id}', [JobVacancyController::class, 'byId']);

        Route::post('/applications', [ApplicationController::class, 'store']);
        Route::get('/applications', [ApplicationController::class, 'show']);

        Route::get('/job_categories', [JobCategoryController::class, 'index']);
    }); 
});
