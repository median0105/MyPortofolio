import { Head } from '@inertiajs/react';
import axios from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { BriefcaseBusiness, Download, ExternalLink, Filter, Github, GraduationCap, Mail, MapPin, Menu, MoonStar, Send, SunMedium, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import SectionHeading from '../../Components/Public/SectionHeading';
import { formatDate, parseErrors } from '../../lib/utils';
import { usePortfolioStore } from '../../stores/portfolio';
import { useThemeStore } from '../../stores/theme';

const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.email('Valid email required'),
    subject: z.string().min(3, 'Subject is required'),
    message: z.string().min(10, 'Tell a little more about the project'),
});

export default function Portfolio() {
    const { profile, settings, skills, projects, experiences, educations, loading, activeProject, fetchPortfolio, setActiveProject } = usePortfolioStore();
    const { initialize, theme, toggleTheme } = useThemeStore();
    const [skillCategory, setSkillCategory] = useState('All');
    const [projectCategory, setProjectCategory] = useState('All');
    const [menuOpen, setMenuOpen] = useState(false);
    const [typingIndex, setTypingIndex] = useState(0);
    const [sending, setSending] = useState(false);

    const contactForm = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: { name: '', email: '', subject: '', message: '' },
    });

    useEffect(() => {
        initialize();
        fetchPortfolio();
    }, [fetchPortfolio, initialize]);

    useEffect(() => {
        const text = profile?.tagline || settings.hero_subtitle || '';

        if (!text) {
            return undefined;
        }

        const timer = setInterval(() => {
            setTypingIndex((current) => (current < text.length ? current + 1 : current));
        }, 28);

        return () => clearInterval(timer);
    }, [profile?.tagline, settings.hero_subtitle]);

    useEffect(() => {
        if (settings.meta_description) {
            const meta = document.querySelector('meta[name="description"]') ?? document.createElement('meta');
            meta.setAttribute('name', 'description');
            meta.setAttribute('content', settings.meta_description);
            document.head.appendChild(meta);
        }
    }, [settings.meta_description]);

    const skillCategories = useMemo(() => ['All', ...new Set(skills.map((skill) => skill.category))], [skills]);
    const filteredSkills = useMemo(() => skills.filter((skill) => skillCategory === 'All' || skill.category === skillCategory), [skills, skillCategory]);
    const projectCategories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category).filter(Boolean))], [projects]);
    const filteredProjects = useMemo(() => projects.filter((project) => projectCategory === 'All' || project.category === projectCategory), [projects, projectCategory]);

    const submitContact = contactForm.handleSubmit(async (values) => {
        setSending(true);

        try {
            await axios.post('/api/contact', values);
            toast.success('Message sent successfully.');
            contactForm.reset();
        } catch (error) {
            toast.error(parseErrors(error));
        } finally {
            setSending(false);
        }
    });

    const navItems = [
        ['about', 'About'],
        ['skills', 'Skills'],
        ['projects', 'Projects'],
        ['timeline', 'Timeline'],
        ['contact', 'Contact'],
    ];

    return (
        <>
            <Head title={settings.meta_title || 'Portfolio'} />

            <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.18),_transparent_30%),radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_35%)]" />

                <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-50/75 backdrop-blur-xl dark:bg-slate-950/70">
                    <div className="section-shell flex h-20 items-center justify-between">
                        <a href="#hero" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
                                <BriefcaseBusiness className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Portfolio</p>
                                <p className="font-semibold text-slate-900 dark:text-white">{profile?.name || 'Fullstack Developer'}</p>
                            </div>
                        </a>

                        <nav className="hidden items-center gap-8 lg:flex">
                            {navItems.map(([id, label]) => <a key={id} href={`#${id}`} className="text-sm text-slate-600 transition hover:text-indigo-500 dark:text-slate-300">{label}</a>)}
                        </nav>

                        <div className="flex items-center gap-3">
                            <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/90 dark:border-slate-700 dark:bg-slate-900">
                                {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
                            </button>
                            <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/90 lg:hidden dark:border-slate-700 dark:bg-slate-900" onClick={() => setMenuOpen((value) => !value)}>
                                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {menuOpen ? (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="section-shell overflow-hidden pb-4 lg:hidden">
                                <div className="surface-card rounded-2xl p-4">
                                    <div className="grid gap-3">
                                        {navItems.map(([id, label]) => <a key={id} href={`#${id}`} className="text-sm text-slate-600 dark:text-slate-300">{label}</a>)}
                                    </div>
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </header>

                <main>
                    <section id="hero" className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr]">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-500">Modern Fullstack Portfolio</p>
                            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight text-slate-950 dark:text-white sm:text-6xl">
                                {settings.hero_title || 'Build modern web products with confidence.'}
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500 dark:text-slate-400">
                                {(profile?.tagline || settings.hero_subtitle || '').slice(0, typingIndex)}
                                <span className="ml-1 inline-block h-6 w-px animate-pulse bg-indigo-500 align-middle" />
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                {profile?.cv_url ? (
                                    <a href={profile.cv_url} target="_blank" className="btn-primary">
                                        <Download className="h-4 w-4" />
                                        Download CV
                                    </a>
                                ) : null}
                                <a href="#projects" className="btn-secondary">View Projects</a>
                            </div>
                            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400">
                                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {profile?.location || 'Remote friendly'}</span>
                                <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> {profile?.email || 'hello@example.com'}</span>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative">
                            <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 to-violet-500/20 blur-3xl" />
                            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5">
                                <div className="overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-slate-900">
                                    {profile?.avatar_url ? (
                                        <img src={profile.avatar_url} alt={profile.name} className="aspect-[4/4.6] w-full object-cover" loading="lazy" />
                                    ) : (
                                        <div className="flex aspect-[4/4.6] items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-500 text-6xl font-semibold text-white">
                                            {profile?.name?.slice(0, 2).toUpperCase() || 'FD'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </section>

                    <section id="about" className="section-shell py-20">
                        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                            <div className="surface-card rounded-[2rem] p-6">
                                <div className="overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-slate-900">
                                    {profile?.about_photo_url ? <img src={profile.about_photo_url} alt={`${profile?.name} about`} className="aspect-[4/4.2] w-full object-cover" loading="lazy" /> : profile?.avatar_url ? <img src={profile.avatar_url} alt={profile?.name} className="aspect-[4/4.2] w-full object-cover" loading="lazy" /> : null}
                                </div>
                            </div>
                            <div>
                                <SectionHeading eyebrow="About" title={settings.about_heading || 'About Me'} description={settings.about_body || profile?.about_me} />
                                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                    {[
                                        ['Location', profile?.location],
                                        ['Email', profile?.email],
                                        ['Phone', profile?.phone],
                                        ['Website', profile?.website_url],
                                    ].map(([label, value]) => (
                                        <div key={label} className="surface-card rounded-2xl p-5">
                                            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                                            <p className="mt-3 text-base font-medium text-slate-900 dark:text-white">{value || '-'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="skills" className="section-shell py-20">
                        <SectionHeading eyebrow="Skills" title="Technology stack with practical depth" description="Skills are grouped for quick scanning, from frontend polish to backend architecture and tooling." />
                        <div className="mt-8 flex flex-wrap gap-3">
                            {skillCategories.map((category) => (
                                <button key={category} type="button" onClick={() => setSkillCategory(category)} className={`rounded-full px-4 py-2 text-sm transition ${skillCategory === category ? 'bg-indigo-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'}`}>
                                    {category}
                                </button>
                            ))}
                        </div>
                        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {(loading ? Array.from({ length: 6 }) : filteredSkills).map((skill, index) => (
                                <motion.div key={skill?.id || index} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="surface-card rounded-2xl p-5">
                                    {loading ? (
                                        <div className="animate-pulse space-y-4">
                                            <div className="h-5 w-28 rounded bg-slate-200 dark:bg-slate-800" />
                                            <div className="h-2 rounded bg-slate-200 dark:bg-slate-800" />
                                        </div>
                                    ) : (
                                        <>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">{skill.category}</p>
                                                </div>
                                                <span className="text-sm font-semibold text-indigo-500">{skill.level}%</span>
                                            </div>
                                            <div className="mt-5 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                                                <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
                                            </div>
                                        </>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    <section id="projects" className="section-shell py-20">
                        <SectionHeading eyebrow="Projects" title="Selected work with live preview flow" description="Each card opens a preview modal with iframe support, links, and fuller context." />
                        <div className="mt-8 flex flex-wrap gap-3">
                            {projectCategories.map((category) => (
                                <button key={category} type="button" onClick={() => setProjectCategory(category)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${projectCategory === category ? 'bg-indigo-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'}`}>
                                    <Filter className="h-4 w-4" />
                                    {category}
                                </button>
                            ))}
                        </div>
                        <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                            {(loading ? Array.from({ length: 3 }) : filteredProjects).map((project, index) => (
                                <motion.button
                                    key={project?.id || index}
                                    type="button"
                                    onClick={() => project && setActiveProject(project)}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="surface-card overflow-hidden rounded-[1.75rem] text-left"
                                >
                                    <div className="aspect-[16/10] bg-slate-100 dark:bg-slate-900">
                                        {loading ? <div className="h-full animate-pulse bg-slate-200 dark:bg-slate-800" /> : project.thumbnail_url ? <img src={project.thumbnail_url} alt={project.title} className="h-full w-full object-cover" loading="lazy" /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-500 text-2xl font-semibold text-white">{project.title.slice(0, 2)}</div>}
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center justify-between gap-3">
                                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project?.title || 'Loading'}</h3>
                                            {project?.is_featured ? <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-500">Featured</span> : null}
                                        </div>
                                        {!loading ? <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{project.description}</p> : null}
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {(project?.tech_stack || []).map((tech) => <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tech}</span>)}
                                        </div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </section>

                    <section id="timeline" className="section-shell py-20">
                        <div className="grid gap-12 xl:grid-cols-2">
                            <div>
                                <SectionHeading eyebrow="Experience" title="Work timeline" description="A clean vertical story of roles, responsibilities, and recent momentum." />
                                <div className="mt-8 space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
                                    {experiences.map((item) => (
                                        <div key={item.id} className="relative">
                                            <span className="absolute -left-[33px] top-1 h-3 w-3 rounded-full bg-indigo-500" />
                                            <p className="text-sm text-indigo-500">{formatDate(item.start_date)} - {item.is_current ? 'Present' : formatDate(item.end_date)}</p>
                                            <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item.position}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{item.company}</p>
                                            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <SectionHeading eyebrow="Education" title="Academic foundation" description="Formal study, core field, and specialization at a glance." />
                                <div className="mt-8 space-y-6">
                                    {educations.map((item) => (
                                        <div key={item.id} className="surface-card rounded-2xl p-6">
                                            <div className="flex items-center gap-3 text-indigo-500"><GraduationCap className="h-5 w-5" /><span className="text-sm">{item.start_year} - {item.end_year || 'Present'}</span></div>
                                            <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{item.degree}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{item.institution}</p>
                                            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="contact" className="section-shell py-20">
                        <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
                            <div>
                                <SectionHeading eyebrow="Contact" title={settings.contact_heading || 'Let us build something strong together.'} description={settings.contact_subtitle || 'Tell me about your product, dashboard, or redesign plan.'} />
                                <div className="mt-8 space-y-4">
                                    {[
                                        ['Email', profile?.email],
                                        ['Location', profile?.location],
                                        ['Website', profile?.website_url],
                                    ].map(([label, value]) => (
                                        <div key={label} className="surface-card rounded-2xl p-5">
                                            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                                            <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">{value || '-'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <form onSubmit={submitContact} className="surface-card rounded-[2rem] p-6 sm:p-8">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <Field label="Name" registration={contactForm.register('name')} error={contactForm.formState.errors.name?.message} />
                                    <Field label="Email" registration={contactForm.register('email')} error={contactForm.formState.errors.email?.message} />
                                </div>
                                <div className="mt-4">
                                    <Field label="Subject" registration={contactForm.register('subject')} error={contactForm.formState.errors.subject?.message} />
                                </div>
                                <div className="mt-4">
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Message</label>
                                    <textarea className="input-ui min-h-40" {...contactForm.register('message')} />
                                    {contactForm.formState.errors.message?.message ? <p className="mt-1 text-xs text-rose-500">{contactForm.formState.errors.message.message}</p> : null}
                                </div>
                                <button type="submit" className="btn-primary mt-6 w-full justify-center" disabled={sending}>
                                    <Send className="h-4 w-4" />
                                    {sending ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-slate-200/70 py-8 dark:border-slate-800">
                    <div className="section-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-slate-500 dark:text-slate-400">{settings.footer_text || 'Built with Laravel and React.'}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                            {profile?.github_url ? <a href={profile.github_url} target="_blank">GitHub</a> : null}
                            {profile?.linkedin_url ? <a href={profile.linkedin_url} target="_blank">LinkedIn</a> : null}
                            {profile?.instagram_url ? <a href={profile.instagram_url} target="_blank">Instagram</a> : null}
                        </div>
                    </div>
                </footer>
            </div>

            <AnimatePresence>
                {activeProject ? (
                    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} className="max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white dark:bg-slate-950">
                            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{activeProject.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{activeProject.category}</p>
                                </div>
                                <button type="button" onClick={() => setActiveProject(null)} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="grid max-h-[calc(92vh-5rem)] gap-0 overflow-auto xl:grid-cols-[1.25fr_0.75fr]">
                                <div className="min-h-[24rem] bg-slate-100 dark:bg-slate-900">
                                    {activeProject.preview_url || activeProject.live_url ? (
                                        <iframe src={activeProject.preview_url || activeProject.live_url} title={activeProject.title} className="h-full min-h-[36rem] w-full" />
                                    ) : activeProject.thumbnail_url ? (
                                        <img src={activeProject.thumbnail_url} alt={activeProject.title} className="h-full w-full object-cover" />
                                    ) : null}
                                </div>
                                <div className="space-y-5 p-6">
                                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{activeProject.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {(activeProject.tech_stack || []).map((tech) => <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tech}</span>)}
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {activeProject.live_url ? <a href={activeProject.live_url} target="_blank" className="btn-primary"><ExternalLink className="h-4 w-4" />Live Demo</a> : null}
                                        {activeProject.github_url ? <a href={activeProject.github_url} target="_blank" className="btn-secondary"><Github className="h-4 w-4" />GitHub</a> : null}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </>
    );
}

function Field({ label, registration, error }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
            <input className="input-ui" {...registration} />
            {error ? <p className="mt-1 text-xs text-rose-500">{error}</p> : null}
        </div>
    );
}
