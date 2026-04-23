<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\AdminPage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        return AdminPage::render('Admin/Settings', [
            'settings' => SiteSetting::keyed(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'hero_title' => ['nullable', 'string', 'max:255'],
            'hero_subtitle' => ['nullable', 'string'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:255'],
            'about_heading' => ['nullable', 'string', 'max:255'],
            'about_body' => ['nullable', 'string'],
            'contact_heading' => ['nullable', 'string', 'max:255'],
            'contact_subtitle' => ['nullable', 'string'],
            'footer_text' => ['nullable', 'string', 'max:255'],
        ]);

        SiteSetting::upsertKeyValues($validated);

        return back()->with('success', 'Site settings updated successfully.');
    }
}
