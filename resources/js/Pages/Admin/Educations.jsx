import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';
import Pagination from '../../Components/Pagination';

export default function Educations({ educations }) {
    const { data, setData, post, processing, reset } = useForm({
        institution: '',
        degree: '',
        field_of_study: '',
        start_year: '',
        end_year: '',
        description: '',
    });

    return (
        <AdminShell title="Educations">
            <Head title="Educations" />
            <AdminPageHeader eyebrow="Education" title="Academic background" description="Keep education data clean for the public animated timeline section." />
            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <AdminSectionCard title="Education list">
                    <div className="space-y-4">
                        {educations.data.map((item) => (
                            <div key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{item.degree}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.institution}</p>
                                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                                    </div>
                                    <button type="button" className="btn-secondary text-rose-500" onClick={() => router.delete(route('admin.educations.destroy', item.id))}>
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Pagination links={educations.links} />
                </AdminSectionCard>
                <AdminSectionCard title="Add education">
                    <form
                        className="space-y-4"
                        onSubmit={(event) => {
                            event.preventDefault();
                            post(route('admin.educations.store'), { onSuccess: () => reset() });
                        }}
                    >
                        <input className="input-ui" value={data.institution} onChange={(event) => setData('institution', event.target.value)} placeholder="Institution" />
                        <input className="input-ui" value={data.degree} onChange={(event) => setData('degree', event.target.value)} placeholder="Degree" />
                        <input className="input-ui" value={data.field_of_study} onChange={(event) => setData('field_of_study', event.target.value)} placeholder="Field of study" />
                        <div className="grid gap-4 md:grid-cols-2">
                            <input className="input-ui" type="number" value={data.start_year} onChange={(event) => setData('start_year', event.target.value)} placeholder="Start year" />
                            <input className="input-ui" type="number" value={data.end_year} onChange={(event) => setData('end_year', event.target.value)} placeholder="End year" />
                        </div>
                        <textarea className="input-ui min-h-32" value={data.description} onChange={(event) => setData('description', event.target.value)} placeholder="Description" />
                        <button className="btn-primary w-full" disabled={processing}>
                            <Plus className="h-4 w-4" />
                            {processing ? 'Saving...' : 'Save education'}
                        </button>
                    </form>
                </AdminSectionCard>
            </div>
        </AdminShell>
    );
}
