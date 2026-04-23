<?php

use App\Http\Controllers\Api\PublicContactController;
use App\Http\Controllers\Api\PublicEducationController;
use App\Http\Controllers\Api\PublicExperienceController;
use App\Http\Controllers\Api\PublicProfileController;
use App\Http\Controllers\Api\PublicProjectController;
use App\Http\Controllers\Api\PublicSettingController;
use App\Http\Controllers\Api\PublicSkillController;
use Illuminate\Support\Facades\Route;

Route::get('/profile', [PublicProfileController::class, 'show']);
Route::get('/settings', [PublicSettingController::class, 'index']);
Route::get('/projects', [PublicProjectController::class, 'index']);
Route::get('/skills', [PublicSkillController::class, 'index']);
Route::get('/experiences', [PublicExperienceController::class, 'index']);
Route::get('/educations', [PublicEducationController::class, 'index']);
Route::post('/contact', [PublicContactController::class, 'store']);
