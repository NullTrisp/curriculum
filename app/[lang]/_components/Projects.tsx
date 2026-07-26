import React from 'react';
import { Dictionary } from '../dictionaries';

interface ProjectsProps {
    dictionary: Dictionary;
}

export default function Projects({ dictionary }: ProjectsProps) {
    return (
        <section className="mb-24 print:hidden" id="projects" data-web-only="true">
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider">
                    {dictionary.projects.title}
                </h2>
                <div className="flex-1 h-px bg-border-color"></div>
                <span className="hidden sm:block text-[10px] font-mono text-primary tracking-widest">
                    {dictionary.projects.webOnlyLabel}
                </span>
            </div>

            <div className="grid gap-6">
                {dictionary.projects.items.map((project) => (
                    <article
                        key={project.href}
                        className="group overflow-hidden border border-border-color bg-panel-bg/20 transition-colors hover:bg-white/[0.02]"
                    >
                        <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="grid md:grid-cols-[220px_1fr] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                            aria-label={`${project.title} — ${dictionary.projects.openProjectLabel}`}
                        >
                            <div className="relative min-h-48 overflow-hidden border-b border-border-color bg-mainframe-bg md:min-h-full md:border-r md:border-b-0">
                                <div className="absolute inset-0 bg-grid opacity-80"></div>
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-cyan-400/10"></div>

                                <div className="relative flex h-full min-h-48 items-center justify-center p-8" aria-hidden="true">
                                    <div className="relative h-28 w-16 rounded-[12px] border-2 border-slate-500 bg-panel-bg shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                                        <div className="absolute left-1/2 top-1.5 h-1 w-5 -translate-x-1/2 rounded-full bg-slate-600"></div>
                                        <div className="absolute inset-x-2 top-5 space-y-2 font-mono text-[6px] text-cyan-300">
                                            <div>&gt; ubuntu</div>
                                            <div className="text-primary">ssh: ready</div>
                                            <div className="text-green-400">tunnel: on</div>
                                        </div>
                                        <div className="absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-slate-600"></div>
                                    </div>

                                    <svg className="absolute left-[calc(50%+24px)] top-1/2 h-16 w-20 -translate-y-1/2 text-primary" viewBox="0 0 80 64" fill="none">
                                        <path d="M4 32h19m34 0h19M23 32c0-9 7-16 17-16s17 7 17 16-7 16-17 16-17-7-17-16Z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                                        <circle cx="40" cy="32" r="4" fill="currentColor" />
                                    </svg>

                                    <div className="absolute right-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-green-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_currentColor]"></span>
                                        Online
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col justify-between p-6 md:p-8">
                                <div>
                                    <div className="mb-4 flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
                                        <span className="text-primary">{project.category}</span>
                                        <span className="text-border-color">/</span>
                                        <span className="text-text-muted">{project.date}</span>
                                    </div>
                                    <h3 className="mb-3 text-2xl font-bold text-white transition-colors group-hover:text-primary">
                                        {project.title}
                                    </h3>
                                    <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="border border-border-color bg-mainframe-bg px-2 py-1 text-xs font-mono text-text-muted">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <span className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-primary">
                                        {dictionary.projects.openProjectLabel}
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M7 17 17 7" />
                                            <path d="M7 7h10v10" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
}
