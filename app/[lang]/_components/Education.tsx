import React from 'react';
import { Dictionary } from '../dictionaries';

interface EducationProps {
    dictionary: Dictionary;
}

const getLogo = (almaMater: string) => {
    if (almaMater.includes('Google')) {
        return (
            <svg viewBox="0 0 24 24" width="14" height="14" xmlns="http://www.w3.org/2000/svg" className="mr-2 shrink-0">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
        );
    }
    if (almaMater.includes('LangChain')) {
        return <span className="mr-2 text-sm shrink-0" role="img" aria-label="LangChain">🦜🔗</span>;
    }
    if (almaMater.includes('Coursera')) {
        return (
            <svg viewBox="0 0 48 48" width="14" height="14" xmlns="http://www.w3.org/2000/svg" className="mr-2 shrink-0">
                <path fill="#0056D2" d="M24.2 12c-6.8 0-12 5.5-12 12.3s5.2 12.3 12 12.3c5 0 9.2-3.1 11-7.6h-5.2c-1.5 2.1-4 3.5-6.7 3.5-4.3 0-7.7-3.4-7.7-7.6s3.4-7.6 7.7-7.6c2.7 0 5.2 1.4 6.7 3.5h5.2c-1.8-4.5-6-7.6-11-7.6z" />
            </svg>
        );
    }
    if (almaMater.includes('Project Management')) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-orange-500 shrink-0">
                <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        );
    }
    if (almaMater.includes('Universidad')) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-blue-400 shrink-0">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
        );
    }
    if (almaMater.includes('Testing System') || almaMater.includes('IELTS')) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-red-400 shrink-0">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        );
    }
    if (almaMater.includes('Colegio')) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-amber-500 shrink-0">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
        );
    }

    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-slate-400 shrink-0">
            <path d="M3 8v14l4-4 4 4 4-4 4 4V8" />
            <path d="M19 2v4" />
            <path d="M15 4h8" />
        </svg>
    );
};

export default function Education({ dictionary }: EducationProps) {
    return (
        <section className="mb-24" id="education">
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.education.title}</h2>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>

            <div className="mb-12">
                <h3 className="text-lg font-bold text-primary mb-6">{dictionary.education.academicTitle}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {dictionary.education.academic.map((item: any, index: number) => (
                        <div key={index} className="group border border-border-color bg-panel-bg/20">
                            <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                                <span className="text-xs font-mono text-primary uppercase tracking-wider flex items-center">
                                    {getLogo(item.almaMater)}
                                    {item.almaMater}
                                </span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2">{item.degree}</h3>
                                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                                    {item.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-2 py-1 text-xs font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.date}</span>
                                    {item.location && item.location !== "" && <span className="px-2 py-1 text-xs font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.location}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-bold text-primary mb-6">{dictionary.education.certificationsTitle}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {dictionary.education.certifications.map((item: any, index: number) => (
                        <div key={index} className="group border border-border-color bg-panel-bg/20">
                            <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                                <span className="text-xs font-mono text-primary uppercase tracking-wider flex items-center">
                                    {getLogo(item.almaMater)}
                                    {item.almaMater}
                                </span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                    <div className="w-2 h-2 rounded-full bg-border-color"></div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2">{item.degree}</h3>
                                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                                    {item.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {item.date && item.date !== "" && <span className="px-2 py-1 text-xs font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.date}</span>}
                                    {item.location && item.location !== "" && <span className="px-2 py-1 text-xs font-mono border border-border-color text-text-muted bg-mainframe-bg">{item.location}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
