import React from 'react';
import { Dictionary } from '../dictionaries';

interface ProfileProps {
    dictionary: Dictionary;
}

export default async function Profile({ dictionary }: ProfileProps) {
    return (
        <section className="mb-20 pt-8" id="profile">
            <div>
                <img src="/profile.jpg" alt="Profile" className="h-48 w-48 square-full object-cover border-4 border-[var(--color-border-color)] shadow-lg" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
                {dictionary.profile.position}<br />
                <span className="text-text-muted">{dictionary.profile.focus}</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-10 items-start">
                <div className="space-y-8">
                    <p className="text-lg text-slate-400 font-light leading-relaxed">
                        {dictionary.profile.description}
                    </p>
                    <div className="flex gap-4">
                        <button className="group relative px-6 py-3 bg-primary hover:bg-primary-dark text-white text-sm font-mono font-bold tracking-wider uppercase transition-all retro-shadow active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer">
                            {dictionary.profile.downloadCV}
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-text-muted mb-2">{dictionary.profile.yearsActiveLabel}</div>
                        <div className="text-white text-lg">{dictionary.profile.yearsActive}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-text-muted mb-2">{dictionary.profile.coreStack}</div>
                        <div className="text-primary text-lg">{dictionary.profile.coreStackTechs}</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
