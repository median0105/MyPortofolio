<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\JsonResponse;

class PublicExperienceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Experience::query()->orderByDesc('start_date')->get(),
        ]);
    }
}
