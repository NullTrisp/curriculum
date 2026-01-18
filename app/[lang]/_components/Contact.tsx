import React from 'react';
import { Dictionary } from '../dictionaries';

interface ContactProps {
    dictionary: Dictionary;
}

export default function Contact({ dictionary }: ContactProps) {
    return (
        <section className="mb-12" id="contact">
            <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.contact.title}</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="border border-border-color bg-panel-bg p-1">
                <div className="bg-mainframe-bg p-8 border border-border-color/50">
                    <div className="flex flex-col gap-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-primary font-bold uppercase block">{dictionary.contact.sender}</label>
                                <input className="w-full bg-panel-bg border border-border-color text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-600 font-mono" placeholder={dictionary.contact.senderExample} type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-primary font-bold uppercase block">{dictionary.contact.return}</label>
                                <input className="w-full bg-panel-bg border border-border-color text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-600 font-mono" placeholder={dictionary.contact.returnExample} type="email" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-mono text-primary font-bold uppercase block">{dictionary.contact.message}</label>
                            <textarea className="w-full bg-panel-bg border border-border-color text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-600 font-mono" placeholder={dictionary.contact.messageExample} rows={4}></textarea>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button className="px-8 py-3 bg-white text-mainframe-bg hover:bg-slate-200 font-mono font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer">
                                {dictionary.contact.message}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
