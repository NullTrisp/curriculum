import React from 'react';

export default function Experience() {
    return (
        <section className="mb-24" id="experience">
            <div className="flex items-center gap-4 mb-8">
                <span className="material-symbols-outlined text-primary">history</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Professional_History</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="border border-border-color divide-y divide-border-color bg-panel-bg/20">
                <div className="hidden md:grid grid-cols-[120px_1fr_150px] gap-4 p-4 bg-panel-bg/50 text-xs font-mono text-text-muted uppercase tracking-wider">
                    <div>Timeline</div>
                    <div>Role & Organization</div>
                    <div className="text-right">Location</div>
                </div>
                <div className="group grid md:grid-cols-[120px_1fr_150px] gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                    <div className="font-mono text-primary text-sm font-bold pt-1">2021—PRES</div>
                    <div>
                        <h4 className="text-lg font-bold text-white mb-1">Lead Software Engineer</h4>
                        <div className="text-sm font-mono text-text-muted mb-3">@ TechCorp Industries</div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                            Architected and deployed enterprise-level SaaS platforms using micro-frontend architecture.
                            Directed a team of 12 developers in refactoring legacy codebases, resulting in a 40% reduction in technical debt.
                        </p>
                    </div>
                    <div className="hidden md:block text-right font-mono text-xs text-text-muted pt-1">SAN FRANCISCO, CA</div>
                </div>
                <div className="group grid md:grid-cols-[120px_1fr_150px] gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                    <div className="font-mono text-text-muted text-sm pt-1">2018—2021</div>
                    <div>
                        <h4 className="text-lg font-bold text-white mb-1">Senior Frontend Developer</h4>
                        <div className="text-sm font-mono text-text-muted mb-3">@ WebFlow Systems</div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                            Spearheaded the migration to strict TypeScript standards across the engineering organization.
                            Optimized runtime performance for core rendering engine.
                        </p>
                    </div>
                    <div className="hidden md:block text-right font-mono text-xs text-text-muted pt-1">REMOTE</div>
                </div>
                <div className="group grid md:grid-cols-[120px_1fr_150px] gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                    <div className="font-mono text-text-muted text-sm pt-1">2016—2018</div>
                    <div>
                        <h4 className="text-lg font-bold text-white mb-1">Junior Developer</h4>
                        <div className="text-sm font-mono text-text-muted mb-3">@ StartUp Inc</div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                            Initial system architect for the core MVP. Integrated various third-party APIs and handled DevOps operations using Docker and AWS.
                        </p>
                    </div>
                    <div className="hidden md:block text-right font-mono text-xs text-text-muted pt-1">NEW YORK, NY</div>
                </div>
            </div>
        </section>
    );
}
