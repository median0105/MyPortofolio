<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Education;
use Illuminate\Http\JsonResponse;

class PublicEducationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Education::query()->orderByDesc('start_year')->get(),
        ]);
    }
}
