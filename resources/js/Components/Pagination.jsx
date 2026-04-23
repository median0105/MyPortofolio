import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <div className="mt-6 flex flex-wrap items-center gap-2">
            {links.map((link, index) => {
                const isPrev = index === 0;
                const isNext = index === links.length - 1;

                return link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        href={link.url}
                        preserveScroll
                        className={`inline-flex h-10 items-center justify-center rounded-xl border px-4 text-sm transition ${
                            link.active
                                ? 'border-indigo-500 bg-indigo-500 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                    >
                        {isPrev ? <ChevronLeft className="h-4 w-4" /> : null}
                        {!isPrev && !isNext ? <span dangerouslySetInnerHTML={{ __html: link.label }} /> : null}
                        {isNext ? <ChevronRight className="h-4 w-4" /> : null}
                    </Link>
                ) : (
                    <span
                        key={`${link.label}-${index}`}
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm text-slate-400 dark:border-slate-700"
                    >
                        {isPrev ? <ChevronLeft className="h-4 w-4" /> : isNext ? <ChevronRight className="h-4 w-4" /> : <span dangerouslySetInnerHTML={{ __html: link.label }} />}
                    </span>
                );
            })}
        </div>
    );
}
