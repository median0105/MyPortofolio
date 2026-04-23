import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';
import Pagination from '../../Components/Pagination';

export default function Experiences({ experiences }) {
    const { data, setData, post, processing, reset } = useForm({
        company: '',
        position: '',
        description: '',
        start_date: '',
        end_date: '',
        is_current: false,
    });

    return (
        <AdminShell title="Experiences">
            <Head title="Experiences" />
            <AdminPageHeader eyebrow="Timeline" title="Work experience timeline" description="Showcase your growth with clean vertical storytelling blocks on the public site." />
            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <AdminSectionCard title="Experience list">
                    <div className="space-y-4">
                        {experiences.data.map((item) => (
                            <div key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{item.position}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.company}</p>
                                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                                    </div>
                                    <button type="button" className="btn-secondary text-rose-500" onClick={() => router.delete(route('admin.experiences.destroy', item.id))}>
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Pagination links={experiences.links} />
                </AdminSectionCard>
                <CrudTimelineForm title="Add experience" data={data} setData={setData} post={post} reset={reset} processing={processing} routeName="admin.experiences.store" />
            </div>
        </AdminShell>
    );
}

function CrudTimelineForm({ title, data, setData, post, reset, processing, routeName }) {
    return (
        <AdminSectionCard title={title}>
            <form
                className="space-y-4"
                onSubmit={(event) => {
                    event.preventDefault();
                    post(route(routeName), { onSuccess: () => reset() });
                }}
            >
                <input className="input-ui" value={data.company} onChange={(event) => setData('company', event.target.value)} placeholder="Company" />
                <input className="input-ui" value={data.position} onChange={(event) => setData('position', event.target.value)} placeholder="Position" />
                <textarea className="input-ui min-h-32" value={data.description} onChange={(event) => setData('description', event.target.value)} placeholder="Description" />
                <div className="grid gap-4 md:grid-cols-2">
                    <input className="input-ui" type="date" value={data.start_date} onChange={(event) => setData('start_date', event.target.value)} />
                    <input className="input-ui" type="date" value={data.end_date} onChange={(event) => setData('end_date', event.target.value)} />
                </div>
                <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                    <input type="checkbox" checked={data.is_current} onChange={(event) => setData('is_current', event.target.checked)} />
                    <span className="text-sm">Current role</span>
                </label>
                <button className="btn-primary w-full" disabled={processing}>
                    <Plus className="h-4 w-4" />
                    {processing ? 'Saving...' : 'Save'}
                </button>
            </form>
        </AdminSectionCard>
    );
}
