import React from 'react';
import { Dictionary } from '../dictionaries';

interface ExperienceProps {
    dictionary: Dictionary;
}

export default function Experience({ dictionary }: ExperienceProps) {
    return (
        <section className="mb-24" id="experience">
            <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.experience.title}</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="border border-border-color divide-y divide-border-color bg-panel-bg/20">
                <div className="hidden md:grid grid-cols-[120px_1fr_150px_150px] gap-4 p-4 bg-panel-bg/50 text-xs font-mono text-text-muted uppercase tracking-wider">
                    <div>{dictionary.experience.timeline}</div>
                    <div>{dictionary.experience.role}</div>
                    <div className="text-right">{dictionary.experience.location}</div>
                    <div className="text-right">TECH</div>
                </div>
                {dictionary.experience.experiences.map((experience, index) => (
                    <div key={index} className="group grid md:grid-cols-[120px_1fr_150px_150px] gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                        <div className="font-mono text-primary text-sm font-bold pt-1">{experience.date}</div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-1">{experience.title}</h4>
                            <div className="text-sm font-mono text-text-muted mb-3">{experience.company}</div>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                                {experience.description}
                            </p>
                        </div>
                        <div className="hidden md:block text-right font-mono text-xs text-text-muted pt-1">{experience.location}</div>
                        <div className="hidden md:block text-right font-mono text-xs text-text-muted pt-1">TECH</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
