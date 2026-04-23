<?php

namespace App\Support;

use Inertia\Inertia;
use Inertia\Response;

class AdminPage
{
    public static function render(string $page, array $props = []): Response
    {
        return Inertia::render($page, [
            'adminNavigation' => [
                ['label' => 'Dashboard', 'href' => route('admin.dashboard'), 'key' => 'dashboard'],
                ['label' => 'Profile', 'href' => route('admin.profile.index'), 'key' => 'profile'],
                ['label' => 'Projects', 'href' => route('admin.projects.index'), 'key' => 'projects'],
                ['label' => 'Skills', 'href' => route('admin.skills.index'), 'key' => 'skills'],
                ['label' => 'Experiences', 'href' => route('admin.experiences.index'), 'key' => 'experiences'],
                ['label' => 'Educations', 'href' => route('admin.educations.index'), 'key' => 'educations'],
                ['label' => 'Messages', 'href' => route('admin.contacts.index'), 'key' => 'messages'],
                ['label' => 'Settings', 'href' => route('admin.settings.index'), 'key' => 'settings'],
            ],
            ...$props,
        ]);
    }
}
