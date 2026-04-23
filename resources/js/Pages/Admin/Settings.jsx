import { Head, useForm } from '@inertiajs/react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';

export default function Settings({ settings }) {
    const { data, setData, put, processing } = useForm({
        hero_title: settings.hero_title || '',
        hero_subtitle: settings.hero_subtitle || '',
        meta_title: settings.meta_title || '',
        meta_description: settings.meta_description || '',
        about_heading: settings.about_heading || '',
        about_body: settings.about_body || '',
        contact_heading: settings.contact_heading || '',
        contact_subtitle: settings.contact_subtitle || '',
        footer_text: settings.footer_text || '',
    });

    return (
        <AdminShell title="Settings">
            <Head title="Settings" />
            <AdminPageHeader eyebrow="SEO & Copy" title="Global site content" description="Control hero copy, metadata, supporting section text, and footer wording." />
            <AdminSectionCard>
                <form
                    className="grid gap-4"
                    onSubmit={(event) => {
                        event.preventDefault();
                        put(route('admin.settings.update'));
                    }}
                >
                    <Field label="Hero title" value={data.hero_title} onChange={(value) => setData('hero_title', value)} />
                    <Field label="Hero subtitle" value={data.hero_subtitle} onChange={(value) => setData('hero_subtitle', value)} />
                    <Field label="Meta title" value={data.meta_title} onChange={(value) => setData('meta_title', value)} />
                    <Field label="Meta description" value={data.meta_description} onChange={(value) => setData('meta_description', value)} textarea />
                    <Field label="About heading" value={data.about_heading} onChange={(value) => setData('about_heading', value)} />
                    <Field label="About body" value={data.about_body} onChange={(value) => setData('about_body', value)} textarea />
                    <Field label="Contact heading" value={data.contact_heading} onChange={(value) => setData('contact_heading', value)} />
                    <Field label="Contact subtitle" value={data.contact_subtitle} onChange={(value) => setData('contact_subtitle', value)} textarea />
                    <Field label="Footer text" value={data.footer_text} onChange={(value) => setData('footer_text', value)} />
                    <button className="btn-primary justify-center" disabled={processing}>
                        {processing ? 'Saving...' : 'Save settings'}
                    </button>
                </form>
            </AdminSectionCard>
        </AdminShell>
    );
}

function Field({ label, value, onChange, textarea = false }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
            {textarea ? (
                <textarea className="input-ui min-h-28" value={value} onChange={(event) => onChange(event.target.value)} />
            ) : (
                <input className="input-ui" value={value} onChange={(event) => onChange(event.target.value)} />
            )}
        </div>
    );
}
