<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PublicProjectController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        return response()->json([
            'data' => Project::query()
                ->where('status', 'published')
                ->when($request->filled('category'), fn ($query) => $query->where('category', $request->string('category')->toString()))
                ->orderByDesc('is_featured')
                ->orderBy('sort_order')
                ->latest()
                ->get()
                ->map(fn (Project $project): array => [
                    ...$project->toArray(),
                    'thumbnail_url' => $project->thumbnail ? Storage::url($project->thumbnail) : null,
                ]),
        ]);
    }
}
