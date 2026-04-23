import { Head, Link } from '@inertiajs/react';
import AdminPageHeader from '../../Components/AdminPageHeader';
import AdminSectionCard from '../../Components/AdminSectionCard';
import AdminShell from '../../Components/AdminShell';

export default function MessageShow({ contact }) {
    return (
        <AdminShell title="Message Detail">
            <Head title="Message Detail" />
            <AdminPageHeader eyebrow="Message" title={contact.subject} description={`From ${contact.name} (${contact.email})`} actions={<Link href={route('admin.contacts.index')} className="btn-secondary">Back</Link>} />
            <AdminSectionCard>
                <p className="whitespace-pre-line text-base leading-7 text-slate-600 dark:text-slate-300">{contact.message}</p>
            </AdminSectionCard>
        </AdminShell>
    );
}
