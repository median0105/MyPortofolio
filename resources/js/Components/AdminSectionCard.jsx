export default function AdminSectionCard({ title, description, children }) {
    return (
        <section className="surface-card rounded-2xl p-6">
            {title ? <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3> : null}
            {description ? <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
            <div className={title || description ? 'mt-5' : ''}>{children}</div>
        </section>
    );
}
