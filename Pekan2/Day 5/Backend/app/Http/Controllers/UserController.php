<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    public function show(Request $request) {
        $user = $request->user()->get();

        return response()->json([
            'user' => [$user]
        ]);
    }

    public function detail(Request $request) {
        
    }
}
