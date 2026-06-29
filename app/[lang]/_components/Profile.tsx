import React from 'react';
import Image from 'next/image';
import { Dictionary } from '../dictionaries';
import DownloadPDF from './DownloadPDF';

interface ProfileProps {
    dictionary: Dictionary;
}

export default async function Profile({ dictionary }: ProfileProps) {
    return (
        <section className="mb-20" id="profile">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
                <div className="flex-shrink-0 mt-1 md:mt-2">
                    <Image
                        src="/profile.jpg"
                        alt={`${dictionary.profile.name}, ${dictionary.profile.position}`}
                        width={192}
                        height={192}
                        priority
                        className="h-48 w-48 square-full object-cover border-4 border-[var(--color-border-color)] shadow-lg"
                    />
                </div>
                <div className="flex flex-col text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
                        {dictionary.profile.name} <br className="block md:hidden" />
                        <br className="hidden md:block" />
                        <span className="text-3xl md:text-4xl text-slate-300 font-medium">{dictionary.profile.position}</span>
                    </h1>

                    <p className="text-2xl md:text-3xl text-text-muted font-medium leading-snug max-w-3xl">
                        {dictionary.profile.focus}
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 items-start">
                <div className="space-y-8">
                    <p className="text-lg text-slate-400 font-light leading-relaxed">
                        {dictionary.profile.description}
                    </p>
                    <div className="flex gap-4">
                        <DownloadPDF dictionary={dictionary} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-slate-400 mb-2 font-mono text-xs uppercase tracking-wider">{dictionary.profile.yearsActiveLabel}</div>
                        <div className="text-white text-xl font-medium">{dictionary.profile.yearsActive}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-slate-400 mb-2 font-mono text-xs uppercase tracking-wider">{dictionary.profile.locationLabel}</div>
                        <div className="text-white text-xl font-medium">{dictionary.profile.location}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-slate-400 mb-2 font-mono text-xs uppercase tracking-wider">{dictionary.profile.languagesLabel}</div>
                        <div className="text-white text-xl font-medium">{dictionary.profile.languages}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-slate-400 mb-2 font-mono text-xs uppercase tracking-wider">{dictionary.profile.coreStack}</div>
                        <div className="text-primary text-xl font-medium">{dictionary.profile.coreStackTechs}</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
