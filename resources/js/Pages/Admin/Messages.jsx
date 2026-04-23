import { Head, Link, router } from '@inertiajs/react';
import { CheckCheck, Trash2 } from 'lucide-react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';
import Pagination from '../../Components/Pagination';

export default function Messages({ contacts }) {
    return (
        <AdminShell title="Messages">
            <Head title="Messages" />
            <AdminPageHeader eyebrow="Inbox" title="Contact submissions" description="Review incoming project inquiries, mark them as read, and remove resolved messages." />
            <AdminSectionCard>
                <div className="space-y-4">
                    {contacts.data.map((message) => (
                        <div key={message.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                <Link href={route('admin.contacts.show', message.id)} className="block flex-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{message.subject}</h3>
                                        {!message.is_read ? <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs text-rose-500">New</span> : null}
                                    </div>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{message.name} • {message.email}</p>
                                    <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{message.message}</p>
                                </Link>
                                <div className="flex gap-2">
                                    {!message.is_read ? (
                                        <button type="button" className="btn-secondary" onClick={() => router.patch(route('admin.contacts.update', message.id))}>
                                            <CheckCheck className="h-4 w-4" />
                                        </button>
                                    ) : null}
                                    <button type="button" className="btn-secondary text-rose-500" onClick={() => router.delete(route('admin.contacts.destroy', message.id))}>
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <Pagination links={contacts.links} />
            </AdminSectionCard>
        </AdminShell>
    );
}
