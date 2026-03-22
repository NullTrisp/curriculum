import React from 'react';
import Image from 'next/image';
import { Dictionary } from '../dictionaries';
import DownloadPDF from './DownloadPDF';

interface ProfileProps {
    dictionary: Dictionary;
}

export default async function Profile({ dictionary }: ProfileProps) {
    return (
        <section className="mb-20 pt-8" id="profile">
            <div>
                <Image src="/profile.jpg" alt={`${dictionary.profile.name} Profile`} width={192} height={192} priority className="h-48 w-48 square-full object-cover border-4 border-[var(--color-border-color)] shadow-lg" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
                {dictionary.profile.name}
                <br />
                {dictionary.profile.position}
                <br />
                <span className="text-text-muted">{dictionary.profile.focus}</span>
            </h1>
            <div className="grid md:grid-cols-2 gap-10 items-start">
                <div className="space-y-8">
                    <p className="text-lg text-slate-400 font-light leading-relaxed">
                        {dictionary.profile.description}
                    </p>
                    <div className="flex gap-4">
                        <DownloadPDF dictionary={dictionary} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-text-muted mb-2">{dictionary.profile.yearsActiveLabel}</div>
                        <div className="text-white text-lg">{dictionary.profile.yearsActive}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-text-muted mb-2">{dictionary.profile.locationLabel}</div>
                        <div className="text-white text-lg">{dictionary.profile.location}</div>
                    </div>
                    <div className="p-4 border border-border-color bg-panel-bg/30">
                        <div className="text-text-muted mb-2">{dictionary.profile.languagesLabel}</div>
                        <div className="text-white text-lg">{dictionary.profile.languages}</div>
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
