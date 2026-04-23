import { Head } from '@inertiajs/react';
import { FolderKanban, Mail, Sparkles } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';

const statIcons = {
    projects: FolderKanban,
    skills: Sparkles,
    unreadMessages: Mail,
};

export default function Dashboard({ stats, recentProjects }) {
    return (
        <AdminShell title="Dashboard">
            <Head title="Dashboard" />

            <AdminPageHeader
                eyebrow="Overview"
                title="Portfolio performance at a glance"
                description="Quick visibility into projects, skill inventory, and incoming contact messages."
            />

            <div className="grid gap-5 md:grid-cols-3">
                {Object.entries(stats).map(([key, value]) => {
                    const Icon = statIcons[key];

                    return (
                        <div key={key} className="surface-card rounded-2xl p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm capitalize text-slate-500 dark:text-slate-400">{key.replace(/([A-Z])/g, ' $1')}</p>
                                    <p className="mt-2 text-4xl font-semibold text-slate-900 dark:text-white">{value}</p>
                                </div>
                                <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-500">
                                    <Icon className="h-6 w-6" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6">
                <AdminSectionCard title="Latest projects" description="Recent portfolio items and publication status.">
                    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
                            <thead className="bg-slate-50 dark:bg-slate-900/70">
                                <tr className="text-left text-slate-500 dark:text-slate-400">
                                    <th className="px-4 py-3 font-medium">Title</th>
                                    <th className="px-4 py-3 font-medium">Category</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                    <th className="px-4 py-3 font-medium">Updated</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {recentProjects.map((project) => (
                                    <tr key={project.id}>
                                        <td className="px-4 py-4 font-medium text-slate-900 dark:text-white">{project.title}</td>
                                        <td className="px-4 py-4 text-slate-500 dark:text-slate-400">{project.category || '-'}</td>
                                        <td className="px-4 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${project.status === 'published' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                                {project.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-slate-500 dark:text-slate-400">{project.updated_at}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </AdminSectionCard>
            </div>
        </AdminShell>
    );
}
