<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('user')->get();

        return response()->json($posts);
    }

    public function show($id)
    {
        $post = Cache::remember("post_{$id}", 60, function () use ($id) {
            return Post::with('user')->findOrFail($id);
        });

        return response()->json($post);
    }

    public function store(Request $request)
    {
        
        $validator = Validator::make($request->all(), [
            'title'   => 'required|string',
            'content' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $post = Post::create([
            'title'   => $request->input('title'),
            'content' => $request->input('content'),
            'user_id' => Auth::id(),
        ]);

        Cache::forget('posts');

        return response()->json($post, 201);
    }
}