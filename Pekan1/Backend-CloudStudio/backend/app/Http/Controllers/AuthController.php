<?php

namespace App\Http\Controllers;

use App\Http\Requests\AuthRequest;
use App\Http\Requests\LoginRequest;
use App\Models\Auditor;
use Illuminate\Http\Request;
use App\Models\Developer;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(AuthRequest $request) {
        $developer = Developer::create([
            'full_name' => $request->full_name,
            'username' => $request->username,
            'password' => $request->password,
            // 'role' => $developer->role
        ]);

        $token = $developer->createToken('auth_token')->plainTextToken;

        $developer->update([
            'remember_token' => $token
        ]);


        return response()->json([
            'message' => 'Registration Successful',
            'user' => [
                'id' => $developer->id,
                'full_name' => $request->full_name,
                'username' => $request->username,
                'role' => 'developer'
            ],
            'token' => $token

        ], 200);
    }

    public function login(LoginRequest $request) {
        $user = Developer::where('username', $request->username)->where('password', $request->password)->first();

        if (!$user) {
            $user = Auditor::where('username', $request->username)->where('password', $request->password)->first();
        }

        if (!$user) {
            return response()->json([
                'message' => 'Username or Password Incorrect',
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        $user->update([
            'remember_token' => $token,
        ]);

        return response()->json([
            'message' => 'Login Successful',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'role' => $user->role,
            ],
            'token' => $token,
        ], 200);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();
        $token = $request->query('token') ?? $request->bearerToken();
        
        $developer = Developer::where('remember_token', $token)->first();
        $auditor = Auditor::where('remember_token', $token)->first();

        if ($developer) {
            $developer->update([
                'remember_token' => null,
            ]);
        }

        if ($auditor) {
            $auditor->update([
                'remember_token' => null,
            ]);
        }

        return response()->json([
            'message' => 'Logout Success'
        ], 200);
    }
}
