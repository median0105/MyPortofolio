export default function AdminPageHeader({ eyebrow, title, description, actions = null }) {
    return (
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
                {eyebrow ? <p className="text-xs uppercase tracking-[0.24em] text-indigo-500">{eyebrow}</p> : null}
                <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{title}</h1>
                {description ? <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
            </div>
            {actions}
        </div>
    );
}
