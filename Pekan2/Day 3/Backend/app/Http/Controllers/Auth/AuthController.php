<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\AuthRequest;
use App\Models\Society;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(AuthRequest $request) {
        $society = Society::with('regional')->where('id_card_number', $request->id_card_number)
        ->where('password', $request->password)->first();

        if (!$society) {
            return response()->json([
                'message' => 'ID Card Number or Password incorrect'
            ], 401);
        }

        $token = md5($society->id_card_number . microtime() . uniqid());

        $society->update([
            'login_tokens' => $token
        ]);

        $userData = $society->toArray();
        $regionalData = $society->regional ? [
            'id' => $society->regional->id,
            'province' => $society->regional->provice,
            'district' => $society->regional->district,
        ] : [];

        unset($userData['id'], $userData['id_card_number'], $userData['regional_id'], $userData['regional'], $userData['login_tokens']);

        $response = array_merge(
            $userData,
            ['token' => $token],
            ['regional' => $regionalData],
        );

        return response()->json($response, 200);
     }

     public function logout(Request $request) {
        $token = $request->bearerToken() ?? $request->query('token');

        $society = Society::where('login_tokens', $token)->first();
        if (!$society || !$token) {
            return response()->json([
                'message' => 'Invalid Token'
            ], 401);
        }

        $society->update([
            'login_tokens' => null,
        ]);

        return response()->json([
            'message' => 'Logout successful'
        ], 200);
     }
}
