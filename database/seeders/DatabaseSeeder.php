<?php

namespace Database\Seeders;

use App\Models\Contact;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::query()->updateOrCreate([
            'email' => 'admin@portfolio.test',
        ], [
            'name' => 'Portfolio Admin',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);

        Profile::query()->updateOrCreate([
            'id' => 1,
        ], [
            'name' => 'Aulia Pratama',
            'tagline' => 'Fullstack developer crafting useful products with Laravel and React.',
            'about_me' => 'I enjoy building polished digital products from API design to front-end interactions. My focus is clean architecture, thoughtful UI, and maintainable delivery.',
            'email' => 'hello@portfolio.test',
            'phone' => '+62 812 3456 7890',
            'location' => 'Jakarta, Indonesia',
            'github_url' => 'https://github.com/example',
            'linkedin_url' => 'https://linkedin.com/in/example',
            'instagram_url' => 'https://instagram.com/example',
            'website_url' => 'https://portfolio.test',
        ]);

        Skill::query()->delete();
        Skill::query()->insert([
            ['name' => 'Laravel', 'category' => 'Backend', 'icon' => 'Server', 'level' => 92, 'is_visible' => true, 'sort_order' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'React', 'category' => 'Frontend', 'icon' => 'PanelsTopLeft', 'level' => 90, 'is_visible' => true, 'sort_order' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Tailwind CSS', 'category' => 'Frontend', 'icon' => 'Palette', 'level' => 88, 'is_visible' => true, 'sort_order' => 3, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'MySQL', 'category' => 'Database', 'icon' => 'Database', 'level' => 86, 'is_visible' => true, 'sort_order' => 4, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Docker', 'category' => 'Tools', 'icon' => 'Box', 'level' => 78, 'is_visible' => true, 'sort_order' => 5, 'created_at' => now(), 'updated_at' => now()],
        ]);

        Project::query()->delete();
        Project::query()->insert([
            [
                'title' => 'Enterprise HR Platform',
                'description' => 'A modular HRIS platform with attendance, payroll, and employee self-service features for distributed teams.',
                'thumbnail' => null,
                'tech_stack' => json_encode(['Laravel', 'React', 'MySQL', 'Tailwind']),
                'live_url' => 'https://example.com',
                'github_url' => 'https://github.com/example/hr-platform',
                'preview_url' => 'https://example.com',
                'category' => 'Web App',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Smart Inventory Dashboard',
                'description' => 'Real-time stock movement dashboard for warehouse managers with alerting and SKU analytics.',
                'thumbnail' => null,
                'tech_stack' => json_encode(['Laravel', 'Inertia', 'React', 'Zustand']),
                'live_url' => 'https://example.com',
                'github_url' => 'https://github.com/example/inventory',
                'preview_url' => 'https://example.com',
                'category' => 'Dashboard',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Experience::query()->delete();
        Experience::query()->insert([
            [
                'company' => 'Nova Digital Studio',
                'position' => 'Senior Fullstack Developer',
                'description' => 'Led Laravel and React delivery for internal tools and customer-facing products.',
                'start_date' => '2023-01-01',
                'end_date' => null,
                'is_current' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'company' => 'Pixel Forge',
                'position' => 'Frontend Engineer',
                'description' => 'Built responsive product interfaces and collaborated closely with product designers.',
                'start_date' => '2020-02-01',
                'end_date' => '2022-12-31',
                'is_current' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Education::query()->delete();
        Education::query()->insert([
            [
                'institution' => 'Universitas Indonesia',
                'degree' => 'Bachelor of Computer Science',
                'field_of_study' => 'Software Engineering',
                'start_year' => 2016,
                'end_year' => 2020,
                'description' => 'Focused on software engineering, databases, and human computer interaction.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Contact::query()->delete();
        Contact::query()->create([
            'name' => 'Sample Client',
            'email' => 'client@example.com',
            'subject' => 'Project inquiry',
            'message' => 'Hello, I would like to discuss a dashboard modernization project.',
            'is_read' => false,
        ]);

        SiteSetting::upsertKeyValues([
            'hero_title' => 'Build modern web products with confidence.',
            'hero_subtitle' => 'Laravel, React, API design, and delightful UI for serious business needs.',
            'meta_title' => 'Aulia Pratama | Fullstack Developer',
            'meta_description' => 'Modern fullstack portfolio built with Laravel, React, Inertia, Tailwind CSS, and MySQL.',
            'about_heading' => 'About Me',
            'about_body' => 'I partner with founders and teams who want systems that feel fast, sharp, and maintainable.',
            'contact_heading' => 'Let us build something strong together.',
            'contact_subtitle' => 'Tell me about your product, team, or redesign plan.',
            'footer_text' => 'Built with Laravel, React, and a lot of coffee.',
        ]);
    }
}
