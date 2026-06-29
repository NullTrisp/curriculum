import React from 'react';
import { Dictionary } from '../dictionaries';

interface SkillsProps {
    dictionary: Dictionary;
}

export default function Skills({ dictionary }: SkillsProps) {
    return (
        <section className="mb-24" id="skills">
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.skills.title}</h2>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                    {dictionary.skills.categories.map((category, catIndex) => (
                        <div key={catIndex} className="group border border-border-color bg-panel-bg/20">
                            <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                                <span className="text-sm font-bold text-white uppercase tracking-wider">{category.name}</span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                </div>
                            </div>
                            <div className="p-6 flex flex-wrap gap-2">
                                {category.items.map((item, index) => (
                                    <span key={index} className="px-2 py-1 text-xs font-mono border border-border-color text-text-muted bg-mainframe-bg">{item as string}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
