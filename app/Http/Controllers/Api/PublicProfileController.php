<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\InteractsWithPortfolioData;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class PublicProfileController extends Controller
{
    use InteractsWithPortfolioData;

    public function show(): JsonResponse
    {
        return response()->json([
            'data' => $this->publicProfile(),
        ]);
    }
}
