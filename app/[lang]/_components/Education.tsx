import React from 'react';
import { Dictionary } from '../dictionaries';

interface EducationProps {
    dictionary: Dictionary;
}

export default function Education({ dictionary }: EducationProps) {
    return (
        <section className="mb-24" id="education">
            <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.education.title}</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {dictionary.education.items.map((item, index) => (
                    <div key={index} className="group border border-border-color bg-panel-bg/20 hover:bg-panel-bg/40 transition-all duration-300">
                        <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                            <span className="text-[10px] font-mono text-primary uppercase font-bold">{item.almaMater}</span>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                <div className="w-2 h-2 rounded-full bg-border-color"></div>
                            </div>
                        </div>
                        <div className="p-6">
                            <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{item.degree}</h4>
                            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                                {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.date}</span>
                                {item.location && item.location !== "" && <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.location}</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
