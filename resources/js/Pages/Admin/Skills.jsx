import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';
import Pagination from '../../Components/Pagination';

export default function Skills({ skills, filters }) {
    const { data, setData, post, processing, reset } = useForm({
        name: '',
        category: 'Frontend',
        icon: 'Sparkles',
        level: 80,
        sort_order: 0,
        is_visible: true,
    });

    return (
        <AdminShell title="Skills">
            <Head title="Skills" />

            <AdminPageHeader
                eyebrow="Capabilities"
                title="Curate skill groups and confidence levels"
                description="Skills appear in animated public cards, grouped by category for easy scanning."
            />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <AdminSectionCard title="Skill inventory">
                    <div className="mb-4">
                        <input
                            className="input-ui"
                            defaultValue={filters.search}
                            placeholder="Search skill"
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    router.get(route('admin.skills.index'), { search: event.currentTarget.value }, { preserveState: true, replace: true });
                                }
                            }}
                        />
                    </div>
                    <div className="grid gap-3">
                        {skills.data.map((skill) => (
                            <div key={skill.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{skill.category}</p>
                                        <div className="mt-3 h-2 w-56 rounded-full bg-slate-200 dark:bg-slate-800">
                                            <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${skill.level}%` }} />
                                        </div>
                                    </div>
                                    <button type="button" className="btn-secondary text-rose-500" onClick={() => router.delete(route('admin.skills.destroy', skill.id))}>
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Pagination links={skills.links} />
                </AdminSectionCard>

                <AdminSectionCard title="Add skill">
                    <form
                        className="space-y-4"
                        onSubmit={(event) => {
                            event.preventDefault();
                            post(route('admin.skills.store'), { onSuccess: () => reset() });
                        }}
                    >
                        <Field label="Name" value={data.name} onChange={(value) => setData('name', value)} />
                        <Field label="Category" value={data.category} onChange={(value) => setData('category', value)} />
                        <Field label="Icon name" value={data.icon} onChange={(value) => setData('icon', value)} />
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Level: {data.level}</label>
                            <input type="range" min="1" max="100" value={data.level} onChange={(event) => setData('level', Number(event.target.value))} className="w-full accent-indigo-500" />
                        </div>
                        <Field label="Sort order" type="number" value={data.sort_order} onChange={(value) => setData('sort_order', value)} />
                        <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                            <input type="checkbox" checked={data.is_visible} onChange={(event) => setData('is_visible', event.target.checked)} />
                            <span className="text-sm">Visible on public site</span>
                        </label>
                        <button className="btn-primary w-full" disabled={processing}>
                            <Plus className="h-4 w-4" />
                            {processing ? 'Saving...' : 'Create skill'}
                        </button>
                    </form>
                </AdminSectionCard>
            </div>
        </AdminShell>
    );
}

function Field({ label, value, onChange, type = 'text' }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
            <input className="input-ui" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
        </div>
    );
}
