import React from 'react';
import { Dictionary } from '../dictionaries';
import { ProjectIllustration } from './ProjectIllustrations';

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

                                <div className="relative flex h-full min-h-48 items-center justify-center" aria-hidden="true">
                                    <ProjectIllustration href={project.href} className="absolute inset-0 h-full w-full" />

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
