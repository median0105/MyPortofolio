<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Support\AdminPage;
use App\Support\MediaUploadService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class ProfileController extends Controller
{
    public function __construct(private readonly MediaUploadService $media) {}

    public function index(): Response
    {
        $profile = Profile::query()->firstOrCreate(
            ['id' => 1],
            ['name' => 'Your Name'],
        );

        return AdminPage::render('Admin/Profile', [
            'profile' => [
                ...$profile->toArray(),
                'avatar_url' => $profile->avatar ? asset('storage/'.$profile->avatar) : null,
                'about_photo_url' => $profile->about_photo ? asset('storage/'.$profile->about_photo) : null,
                'cv_url' => $profile->cv_file ? asset('storage/'.$profile->cv_file) : null,
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'about_me' => ['nullable', 'string'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'location' => ['nullable', 'string', 'max:255'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'instagram_url' => ['nullable', 'url', 'max:255'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'avatar' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'about_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'cv_file' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
        ]);

        $profile = Profile::query()->firstOrCreate(['id' => 1], ['name' => $validated['name']]);
        $validated['avatar'] = $this->media->uploadImage($request->file('avatar'), 'portfolio/avatar', $profile->avatar);
        $validated['about_photo'] = $this->media->uploadImage($request->file('about_photo'), 'portfolio/about', $profile->about_photo);
        $validated['cv_file'] = $this->media->uploadFile($request->file('cv_file'), 'portfolio/cv', $profile->cv_file);

        $profile->fill($validated)->save();

        return back()->with('success', 'Profile updated successfully.');
    }
}
