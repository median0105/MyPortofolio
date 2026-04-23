<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Project;
use App\Models\Skill;
use App\Support\AdminPage;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return AdminPage::render('Admin/Dashboard', [
            'stats' => [
                'projects' => Project::query()->count(),
                'skills' => Skill::query()->count(),
                'unreadMessages' => Contact::query()->where('is_read', false)->count(),
            ],
            'recentProjects' => Project::query()
                ->latest()
                ->take(5)
                ->get()
                ->map(fn (Project $project): array => [
                    'id' => $project->id,
                    'title' => $project->title,
                    'status' => $project->status,
                    'category' => $project->category,
                    'is_featured' => $project->is_featured,
                    'updated_at' => $project->updated_at?->format('d M Y H:i'),
                ]),
        ]);
    }
}
