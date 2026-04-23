<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Support\AdminPage;
use App\Support\MediaUploadService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class ProjectController extends Controller
{
    public function __construct(private readonly MediaUploadService $media) {}

    public function index(Request $request): Response
    {
        return AdminPage::render('Admin/Projects', [
            'filters' => [
                'search' => $request->string('search')->toString(),
                'status' => $request->string('status')->toString(),
            ],
            'projects' => Project::query()
                ->when($request->filled('search'), fn ($query) => $query->where('title', 'like', '%'.$request->string('search')->toString().'%'))
                ->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')->toString()))
                ->orderByDesc('is_featured')
                ->orderBy('sort_order')
                ->latest()
                ->paginate(8)
                ->through(fn (Project $project): array => [
                    ...$project->toArray(),
                    'thumbnail_url' => $project->thumbnail ? asset('storage/'.$project->thumbnail) : null,
                ])
                ->withQueryString(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Project::query()->create($this->validated($request));

        return back()->with('success', 'Project created successfully.');
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $project->update($this->validated($request, $project));

        return back()->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $this->media->delete($project->thumbnail);
        $project->delete();

        return back()->with('success', 'Project deleted successfully.');
    }

    private function validated(Request $request, ?Project $project = null): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'tech_stack' => ['nullable'],
            'live_url' => ['nullable', 'url', 'max:255'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'preview_url' => ['nullable', 'url', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'status' => ['required', 'in:published,draft'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['thumbnail'] = $this->media->uploadImage(
            $request->file('thumbnail'),
            'portfolio/projects',
            $project?->thumbnail,
        );

        $validated['tech_stack'] = collect($request->input('tech_stack'))
            ->when(is_string($request->input('tech_stack')), fn () => collect(explode(',', (string) $request->input('tech_stack'))))
            ->map(fn ($item) => trim((string) $item))
            ->filter()
            ->values()
            ->all();

        return $validated;
    }
}
