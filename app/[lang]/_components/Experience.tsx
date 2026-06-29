import React from 'react';
import { Dictionary } from '../dictionaries';

interface ExperienceProps {
    dictionary: Dictionary;
}

export default function Experience({ dictionary }: ExperienceProps) {
    return (
        <section className="mb-24" id="experience">
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.experience.title}</h2>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="border border-border-color divide-y divide-border-color bg-panel-bg/20">
                <div className="hidden md:grid grid-cols-[120px_1fr_150px] gap-4 p-4 bg-panel-bg/30 text-sm font-medium text-slate-400 uppercase tracking-wider">
                    <div>{dictionary.experience.timeline}</div>
                    <div>{dictionary.experience.role}</div>
                    <div className="text-right">{dictionary.experience.location}</div>
                </div>
                {dictionary.experience.experiences.map((experience, index) => (
                    <div key={index} className="group grid md:grid-cols-[120px_1fr_150px] gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                        <div className="font-mono text-primary text-sm font-semibold pt-1">{experience.date}</div>
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">{experience.title}</h3>
                            <div className="text-base font-medium text-slate-300 mb-3"
                                dangerouslySetInnerHTML={{ __html: experience.company }}
                            />
                            <div className="experience-description text-sm text-slate-400 leading-relaxed max-w-2xl"
                                dangerouslySetInnerHTML={{ __html: experience.description }}
                            />
                        </div>
                        <div className="hidden md:block text-right text-sm text-slate-400 pt-1">{experience.location}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
