<?php

namespace App\Http\Controllers\Concerns;

use App\Models\Profile;
use App\Models\SiteSetting;
use Illuminate\Support\Facades\Storage;

trait InteractsWithPortfolioData
{
    protected function publicProfile(): array
    {
        $profile = Profile::query()->first();

        if (! $profile) {
            return [];
        }

        return [
            ...$profile->toArray(),
            'avatar_url' => $profile->avatar ? Storage::url($profile->avatar) : null,
            'about_photo_url' => $profile->about_photo ? Storage::url($profile->about_photo) : null,
            'cv_url' => $profile->cv_file ? Storage::url($profile->cv_file) : null,
        ];
    }

    protected function publicSettings(): array
    {
        return SiteSetting::keyed();
    }
}
