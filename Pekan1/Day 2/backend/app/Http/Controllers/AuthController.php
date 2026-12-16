<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Society;
use App\Http\Requests\LoginRequest;

class AuthController extends Controller
{
    public function login(LoginRequest $request) {
        $society = Society::with('regional')->where('username', $request->username)->where('password', $request->password)
        ->first();

        if (! $society) {
            return response()->json([
                'message' => 'Username of Password Incorrect',
            ], 401);
        }

        $token = $society->createToken('auth-token')->plainTextToken;

        $userData = $society->toArray();

        $regionalData = $society->regional ? [
            'regional' => [
                'id' => $society->regional->id,
                'province' => $society->regional->province,
                'district' => $society->regional->district,

            ]
        ] : [];

        unset($userData['regional_id'], $userData['regional']);

        $data = array_merge(
            $userData,
            ['token' => $token],
            $regionalData,
        );

        return response()->json($data, 200);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logout Success']);
    }
}
