import { Head, useForm } from '@inertiajs/react';
import { Upload } from 'lucide-react';
import { useState } from 'react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';

export default function AdminProfile({ profile }) {
    const { data, setData, post, processing, errors } = useForm({
        ...profile,
        _method: 'put',
        avatar: null,
        about_photo: null,
        cv_file: null,
    });
    const [avatarPreview, setAvatarPreview] = useState(profile.avatar_url);
    const [aboutPhotoPreview, setAboutPhotoPreview] = useState(profile.about_photo_url);

    const submit = (event) => {
        event.preventDefault();
        post(route('admin.profile.update'), { forceFormData: true });
    };

    return (
        <AdminShell title="Profile">
            <Head title="Admin Profile" />

            <AdminPageHeader
                eyebrow="Profile"
                title="Shape the public first impression"
                description="Update your bio, social links, hero copy companion text, and downloadable CV."
            />

            <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <AdminSectionCard title="Core profile" description="Primary information shown throughout the landing page.">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Input label="Name" value={data.name || ''} onChange={(value) => setData('name', value)} error={errors.name} />
                        <Input label="Tagline" value={data.tagline || ''} onChange={(value) => setData('tagline', value)} error={errors.tagline} />
                        <Input label="Email" value={data.email || ''} onChange={(value) => setData('email', value)} error={errors.email} />
                        <Input label="Phone" value={data.phone || ''} onChange={(value) => setData('phone', value)} error={errors.phone} />
                        <Input label="Location" value={data.location || ''} onChange={(value) => setData('location', value)} error={errors.location} />
                        <Input label="Website URL" value={data.website_url || ''} onChange={(value) => setData('website_url', value)} error={errors.website_url} />
                        <Input label="GitHub URL" value={data.github_url || ''} onChange={(value) => setData('github_url', value)} error={errors.github_url} />
                        <Input label="LinkedIn URL" value={data.linkedin_url || ''} onChange={(value) => setData('linkedin_url', value)} error={errors.linkedin_url} />
                        <Input label="Instagram URL" value={data.instagram_url || ''} onChange={(value) => setData('instagram_url', value)} error={errors.instagram_url} />
                    </div>
                    <div className="mt-4">
                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">About Me</label>
                        <textarea className="input-ui min-h-40" value={data.about_me || ''} onChange={(event) => setData('about_me', event.target.value)} />
                        {errors.about_me ? <p className="mt-1 text-xs text-rose-500">{errors.about_me}</p> : null}
                    </div>
                </AdminSectionCard>

                <div className="space-y-6">
                    <AdminSectionCard title="Media assets" description="Separate images for hero and about sections, plus CV for the CTA section.">
                        <div className="space-y-5">
                            <div className="rounded-2xl border border-dashed border-slate-300 p-5 dark:border-slate-700">
                                <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-200">Hero photo</p>
                                <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900">
                                    {avatarPreview ? <img src={avatarPreview} alt="Preview" className="h-full w-full object-cover" /> : <Upload className="h-10 w-10 text-slate-400" />}
                                </div>
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp"
                                    onChange={(event) => {
                                        const file = event.target.files?.[0];
                                        setData('avatar', file);
                                        if (file) {
                                            setAvatarPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="input-ui"
                                />
                                {errors.avatar ? <p className="mt-1 text-xs text-rose-500">{errors.avatar}</p> : null}
                            </div>

                            <div className="rounded-2xl border border-dashed border-slate-300 p-5 dark:border-slate-700">
                                <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-200">About section photo</p>
                                <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900">
                                    {aboutPhotoPreview ? <img src={aboutPhotoPreview} alt="About preview" className="h-full w-full object-cover" /> : <Upload className="h-10 w-10 text-slate-400" />}
                                </div>
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp"
                                    onChange={(event) => {
                                        const file = event.target.files?.[0];
                                        setData('about_photo', file);
                                        if (file) {
                                            setAboutPhotoPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="input-ui"
                                />
                                {errors.about_photo ? <p className="mt-1 text-xs text-rose-500">{errors.about_photo}</p> : null}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">CV file</label>
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    onChange={(event) => setData('cv_file', event.target.files?.[0] || null)}
                                    className="input-ui"
                                />
                                {profile.cv_url ? <a href={profile.cv_url} target="_blank" className="mt-2 inline-block text-sm text-indigo-500">Current CV</a> : null}
                                {errors.cv_file ? <p className="mt-1 text-xs text-rose-500">{errors.cv_file}</p> : null}
                            </div>
                        </div>
                    </AdminSectionCard>

                    <button type="submit" className="btn-primary w-full" disabled={processing}>
                        {processing ? 'Saving...' : 'Save profile'}
                    </button>
                </div>
            </form>
        </AdminShell>
    );
}

function Input({ label, value, onChange, error }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
            <input className="input-ui" value={value} onChange={(event) => onChange(event.target.value)} />
            {error ? <p className="mt-1 text-xs text-rose-500">{error}</p> : null}
        </div>
    );
}
