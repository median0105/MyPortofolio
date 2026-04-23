export default function SectionHeading({ eyebrow, title, description }) {
    return (
        <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
            {description ? <p className="mt-3 text-base leading-7 text-slate-500 dark:text-slate-400">{description}</p> : null}
        </div>
    );
}
