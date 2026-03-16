<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Login endpoint - accepts email and password
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:3',
        ]);

        // TODO: Implement actual authentication against database
        // For now, return success for demo
        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'user' => [
                'email' => $validated['email'],
                'id' => 1,
            ],
        ])->setStatusCode(200);
    }

    /**
     * Register endpoint
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:3|confirmed',
            'fullName' => 'required|string',
            'role' => 'required|in:student,teacher,admin',
        ]);

        // TODO: Create user in database
        return response()->json([
            'success' => true,
            'message' => 'Registration successful',
        ])->setStatusCode(201);
    }

    /**
     * Get current user
     */
    public function getCurrentUser(Request $request)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Not authenticated',
            ])->setStatusCode(401);
        }

        return response()->json([
            'success' => true,
            'user' => $user,
        ]);
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        // TODO: Implement logout logic (token revocation, etc)
        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully',
        ]);
    }
}
