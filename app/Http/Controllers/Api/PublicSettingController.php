<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\InteractsWithPortfolioData;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class PublicSettingController extends Controller
{
    use InteractsWithPortfolioData;

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => $this->publicSettings(),
        ]);
    }
}
