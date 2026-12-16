<?php

namespace App\Http\Controllers;

use App\Models\JobCategory;

class JobCategoryController extends Controller
{
    public function index()
    {
        return response()->json([
            'categories' => JobCategory::query()
                ->orderBy('id')
                ->get(['id', 'job_category']),
        ]);
    }
}