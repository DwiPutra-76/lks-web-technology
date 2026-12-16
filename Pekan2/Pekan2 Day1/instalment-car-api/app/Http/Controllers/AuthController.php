<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Models\Society;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(LoginRequest $request) {
        $society = Society::with('regional')->where('id_card_number', $request->id_card_number)->first();

        if (!$society || $society->password !== $request->password) {
            return response()->json([
                'status' => false,
                'message' => 'ID Card Number or Password incorrect'
            ], 401);
        }

        $token = $society->createToken('auth_token')->plainTextToken;

        $data = $society->toArray();
        $regional = $data['regional'] ?? null;
        unset($data['regional']);

        $data['token'] = $token;
        $data['regional'] = $regional;

        return response()->json([
            'status' => true,
            'message' => 'Login Successfully',
            'data' => $data,
        ], 200);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => true,
            'message' => 'Logout Successfully'
        ], 200);
    }
}
