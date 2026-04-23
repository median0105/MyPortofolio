<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Support\AdminPage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(): Response
    {
        return AdminPage::render('Admin/Experiences', [
            'experiences' => Experience::query()
                ->orderByDesc('start_date')
                ->paginate(10),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Experience::query()->create($this->validated($request));

        return back()->with('success', 'Experience created successfully.');
    }

    public function update(Request $request, Experience $experience): RedirectResponse
    {
        $experience->update($this->validated($request));

        return back()->with('success', 'Experience updated successfully.');
    }

    public function destroy(Experience $experience): RedirectResponse
    {
        $experience->delete();

        return back()->with('success', 'Experience deleted successfully.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'company' => ['required', 'string', 'max:255'],
            'position' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'is_current' => ['nullable', 'boolean'],
        ]);
    }
}
