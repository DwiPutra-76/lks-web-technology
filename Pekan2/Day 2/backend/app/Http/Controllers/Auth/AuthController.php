<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\AuthRequest;
use App\Models\Regional;
use App\Models\Society;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(AuthRequest $request) {
        $society = Society::with('regional')->where('id_card_number', $request->id_card_number)->where('password', $request->password)
        ->first();

        if (!$society) {
            return response()->json([
                'message' => 'ID Card Number or Password incorrect',
            ], 401);
        }

        $token = $society->createToken('auth_token')->plainTextToken;

        $society->update([
            'login_tokens' => $token
        ]);

        $userData = $society->toArray();

        $regional = $society->regional ? [
            'regional' => [
                'id' => $society->regional->id,
                'province' => $society->regional->province,
                'district' => $society->regional->district,
            ]
        ] : [];

        unset($userData['regional_id'], $userData['regional']);

        $data = array_merge([
            $userData,
            'token' => $token,
            $regional,
        ]);

        return response()->json($data, 200);
    }

    public function logout(Request $request) {
        // $token = $request->query('token') ?? $request->bearerToken();
        $request->user()->currentAccessToken()->delete();

        // $society = Society::where('login_tokens', $token)->first();
        
        // $society->update([
        //     'login_tokens' => null
        // ]);

        return response()->json(['message' => 'Logout Success'], 200);
    }
}
