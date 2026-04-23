import { Head, router, useForm } from '@inertiajs/react';
import { ExternalLink, Github, Plus, Trash2 } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';
import Pagination from '../../Components/Pagination';

const blankProject = {
    title: '',
    description: '',
    category: '',
    status: 'published',
    sort_order: 0,
    is_featured: false,
    live_url: '',
    github_url: '',
    preview_url: '',
    tech_stack: '',
    thumbnail: null,
};

export default function Projects({ projects, filters }) {
    const { data, setData, post, processing, reset, errors } = useForm(blankProject);

    const submit = (event) => {
        event.preventDefault();
        post(route('admin.projects.store'), {
            forceFormData: true,
            onSuccess: () => reset(blankProject),
        });
    };

    return (
        <AdminShell title="Projects">
            <Head title="Projects" />

            <AdminPageHeader
                eyebrow="Portfolio Work"
                title="Manage project showcase"
                description="Control visibility, featured status, links, preview embeds, and technical stack presentation."
            />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <AdminSectionCard title="Project list" description="Published and draft items with pagination.">
                    <div className="mb-4 flex gap-3">
                        <input
                            className="input-ui"
                            defaultValue={filters.search}
                            placeholder="Search project"
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    router.get(route('admin.projects.index'), { ...filters, search: event.currentTarget.value }, { preserveState: true, replace: true });
                                }
                            }}
                        />
                        <select
                            className="input-ui max-w-40"
                            defaultValue={filters.status}
                            onChange={(event) => router.get(route('admin.projects.index'), { ...filters, status: event.target.value }, { preserveState: true, replace: true })}
                        >
                            <option value="">All</option>
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                        </select>
                    </div>

                    <div className="grid gap-4">
                        {projects.data.map((project) => (
                            <div key={project.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                    <div className="flex gap-4">
                                        <div className="h-20 w-28 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                                            {project.thumbnail_url ? <img src={project.thumbnail_url} alt={project.title} className="h-full w-full object-cover" /> : null}
                                        </div>
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                                                <span className={`rounded-full px-3 py-1 text-xs ${project.status === 'published' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{project.status}</span>
                                            </div>
                                            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{project.description}</p>
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {(project.tech_stack || []).map((tech) => (
                                                    <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tech}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        {project.live_url ? <a href={project.live_url} target="_blank" className="btn-secondary"><ExternalLink className="h-4 w-4" /></a> : null}
                                        {project.github_url ? <a href={project.github_url} target="_blank" className="btn-secondary"><Github className="h-4 w-4" /></a> : null}
                                        <button type="button" onClick={() => router.delete(route('admin.projects.destroy', project.id))} className="btn-secondary text-rose-500"><Trash2 className="h-4 w-4" /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Pagination links={projects.links} />
                </AdminSectionCard>

                <AdminSectionCard title="Add project" description="Create a new public case study card.">
                    <form className="space-y-4" onSubmit={submit}>
                        <div className="grid gap-4 md:grid-cols-2">
                            <Field label="Title" value={data.title} onChange={(value) => setData('title', value)} error={errors.title} />
                            <Field label="Category" value={data.category} onChange={(value) => setData('category', value)} error={errors.category} />
                            <Field label="Live URL" value={data.live_url} onChange={(value) => setData('live_url', value)} error={errors.live_url} />
                            <Field label="GitHub URL" value={data.github_url} onChange={(value) => setData('github_url', value)} error={errors.github_url} />
                            <Field label="Preview URL" value={data.preview_url} onChange={(value) => setData('preview_url', value)} error={errors.preview_url} />
                            <Field label="Tech Stack" value={data.tech_stack} onChange={(value) => setData('tech_stack', value)} placeholder="Laravel, React, MySQL" />
                        </div>
                        <textarea className="input-ui min-h-36" value={data.description} onChange={(event) => setData('description', event.target.value)} placeholder="Project description" />
                        <div className="grid gap-4 md:grid-cols-3">
                            <select className="input-ui" value={data.status} onChange={(event) => setData('status', event.target.value)}>
                                <option value="published">Published</option>
                                <option value="draft">Draft</option>
                            </select>
                            <input className="input-ui" type="number" min="0" value={data.sort_order} onChange={(event) => setData('sort_order', event.target.value)} placeholder="Sort order" />
                            <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 dark:border-slate-700">
                                <input type="checkbox" checked={data.is_featured} onChange={(event) => setData('is_featured', event.target.checked)} />
                                <span className="text-sm">Featured</span>
                            </label>
                        </div>
                        <input type="file" accept=".jpg,.jpeg,.png,.webp" className="input-ui" onChange={(event) => setData('thumbnail', event.target.files?.[0] || null)} />
                        <button type="submit" className="btn-primary w-full" disabled={processing}>
                            <Plus className="h-4 w-4" />
                            {processing ? 'Saving...' : 'Create project'}
                        </button>
                    </form>
                </AdminSectionCard>
            </div>
        </AdminShell>
    );
}

function Field({ label, value, onChange, error, placeholder }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
            <input className="input-ui" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
            {error ? <p className="mt-1 text-xs text-rose-500">{error}</p> : null}
        </div>
    );
}
