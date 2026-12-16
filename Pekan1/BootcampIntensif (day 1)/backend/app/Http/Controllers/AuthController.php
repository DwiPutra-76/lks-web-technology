<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use Illuminate\Http\Request;
use App\Models\Society;

class AuthController extends Controller
{
    public function login(LoginRequest $request) {
        $society = Society::with('regional')->where('id_card_number', $request->id_card_number)->where('password', $request->password)
        ->first();

        if (! $society) {
            return response()->json([
                'message' => 'ID Card Number or Password is incorrect',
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

        $responeData = array_merge(
            $userData,
            ['token' => $token],
            $regionalData,
        );

        return response()->json($responeData, 200);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logout Success'], 200);
    }
}
