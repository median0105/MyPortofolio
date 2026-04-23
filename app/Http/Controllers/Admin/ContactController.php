<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Support\AdminPage;
use Illuminate\Http\RedirectResponse;
use Inertia\Response;

class ContactController extends Controller
{
    public function index(): Response
    {
        return AdminPage::render('Admin/Messages', [
            'contacts' => Contact::query()
                ->latest()
                ->paginate(12),
        ]);
    }

    public function show(Contact $contact): Response
    {
        $contact->update(['is_read' => true]);

        return AdminPage::render('Admin/MessageShow', [
            'contact' => $contact->fresh(),
        ]);
    }

    public function update(Contact $contact): RedirectResponse
    {
        $contact->update(['is_read' => true]);

        return back()->with('success', 'Message marked as read.');
    }

    public function destroy(Contact $contact): RedirectResponse
    {
        $contact->delete();

        return back()->with('success', 'Message deleted successfully.');
    }
}
