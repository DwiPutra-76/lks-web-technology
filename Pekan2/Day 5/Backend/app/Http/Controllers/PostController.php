<?php

namespace App\Http\Controllers;

use App\Http\Requests\PostRequest;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\SoftDeletes;

class PostController extends Controller
{
    public function store(PostRequest $request) {
        $post = $request->user()->posts()->create($request->validated());

        return response()->json([
            'message' => 'Create post success',
        ]);
    }

    public function index(Request $request) {
        $user = $request->user();

        $post = Post::where('user_id', $user->id)->first();
        return response()->json([
            'post' => [
                'id' => $post->id,
                'caption' => $post->caption,
                'created_at' => $post->created_at,
                'user' => [
                    'id' => $user->id,
                    'full_name' => $user->full_name,
                    'username' => $user->username,
                    'bio' => $user->bio,
                    'is_private' => $user->is_private,
                    'created_at' => $user->created_at,
                ]
            ]
        ]);
    }

    public function destroy(Request $request, $id) {
    }


}
