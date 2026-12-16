<?php

namespace App\Http\Controllers;

use App\Models\Vacancy;
use Illuminate\Http\Request;

class VacancyController extends Controller
{
    public function index(Request $request) {
        $vacancy = Vacancy::with(['category', 'regional', 'availablePositions'])->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Kopdes vacancies retrieved successfully',
            'data' => [
                'vacancies' => $vacancy
            ],
        ]);
    }

    public function byId(Request $request, $id) {
        $vacancy = Vacancy::with(['category:id,job_category', 'regional', 'availablePositions'])->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'message' => 'Vacancy details retrieved successfully',
            'data' => [
                'vacancy' => $vacancy,
            ]
        ]);
    }
}
