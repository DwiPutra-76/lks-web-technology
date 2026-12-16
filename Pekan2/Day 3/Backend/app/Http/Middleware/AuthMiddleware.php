<?php

namespace App\Http\Middleware;

use App\Models\Society;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AuthMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken() ?? $request->query('token');

        $society = Society::where('login_tokens', $token)->first();
        
        if (!$token || !$society) {
            return response()->json([
                'message' => 'Unauthorized User'
            ], 401);
        }

        $request->setUserResolver(function () use ($society) {
            return $society;
        });

        return $next($request);
    }
}
