import { Link, usePage } from '@inertiajs/react';
import { FolderKanban, GraduationCap, LayoutDashboard, Mail, Menu, Settings, Sparkles, UserRound, Wrench, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { cn } from '../lib/utils';

const icons = {
    dashboard: LayoutDashboard,
    profile: UserRound,
    projects: FolderKanban,
    skills: Sparkles,
    experiences: Wrench,
    educations: GraduationCap,
    messages: Mail,
    settings: Settings,
};

export default function AdminShell({ title, children }) {
    const { auth, adminNavigation = [] } = usePage().props;
    const [open, setOpen] = useState(false);
    const currentPath = usePage().url;
    const activeTitle = useMemo(() => title ?? 'Admin Panel', [title]);

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
            <div className="flex min-h-screen">
                <aside className={cn(
                    'fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-slate-900/95 px-5 py-6 text-slate-100 transition-transform lg:static lg:translate-x-0',
                    open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
                )}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.24em] text-indigo-300">Portfolio CMS</p>
                            <h1 className="mt-2 text-xl font-semibold">Control Center</h1>
                        </div>
                        <button type="button" className="lg:hidden" onClick={() => setOpen(false)}>
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="mt-8 space-y-2">
                        {adminNavigation.map((item) => {
                            const Icon = icons[item.key] ?? LayoutDashboard;
                            const isActive = currentPath.startsWith(new URL(item.href).pathname);

                            return (
                                <Link
                                    key={item.key}
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition',
                                        isActive
                                            ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                                            : 'text-slate-300 hover:bg-white/5 hover:text-white',
                                    )}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
                        <div className="section-shell flex h-20 items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setOpen(true)}
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                >
                                    <Menu className="h-5 w-5" />
                                </button>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Admin</p>
                                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{activeTitle}</h2>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <ThemeToggle />
                                <div className="hidden text-right sm:block">
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{auth.user?.name}</p>
                                    <p className="text-xs text-slate-500">{auth.user?.email}</p>
                                </div>
                                <Link href={route('logout')} method="post" as="button" className="btn-secondary">
                                    Logout
                                </Link>
                            </div>
                        </div>
                    </header>

                    <main className="section-shell flex-1 py-8">{children}</main>
                </div>
            </div>
        </div>
    );
}
