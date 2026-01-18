import React from 'react';
import { Dictionary } from '../dictionaries';

interface SkillsProps {
    dictionary: Dictionary;
}

export default function Skills({ dictionary }: SkillsProps) {
    return (
        <section className="mb-24" id="skills">
            <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.skills.title}</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="grid gap-6">
                <div className="group border border-border-color bg-panel-bg/20 hover:bg-panel-bg/40 transition-all duration-300">
                    <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                        </div>
                    </div>
                    <div className="p-6 flex flex-wrap gap-2">
                        {dictionary.skills.items.map((item, index) => (
                            <span key={index} className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">{item}</span>

                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
