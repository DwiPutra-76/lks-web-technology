<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function show(Request $request) {
        // $user = $request->user();

        $categories = Category::get();

        return response()->json([
            'status' => 'success',
            'message' => 'Get all categories successful',
            'data' => [
                $categories,
            ],
        ], 200);
    }
}
