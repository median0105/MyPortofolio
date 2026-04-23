<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicSkillController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        return response()->json([
            'data' => Skill::query()
                ->where('is_visible', true)
                ->when($request->filled('category'), fn ($query) => $query->where('category', $request->string('category')->toString()))
                ->orderBy('sort_order')
                ->orderBy('name')
                ->get(),
        ]);
    }
}
