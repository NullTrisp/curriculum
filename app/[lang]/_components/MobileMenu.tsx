'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Dictionary } from '../dictionaries';

interface MobileMenuProps {
    dictionary: Dictionary;
}

export default function MobileMenu({ dictionary }: MobileMenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-text-muted hover:text-primary transition-colors focus:outline-none"
                aria-label="Toggle menu"
            >
                <div className={`transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
                    {isOpen ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    )}
                </div>
            </button>

            <div
                className={`absolute top-[60px] left-0 right-0 bg-mainframe-bg border-b border-border-color shadow-lg p-4 z-50 transition-all duration-300 ease-in-out origin-top ${isOpen
                        ? 'opacity-100 translate-y-0 visible'
                        : 'opacity-0 -translate-y-2 invisible'
                    }`}
            >
                <nav className="flex flex-col gap-2">
                    <Link
                        href="#profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm font-mono text-text-muted hover:text-white hover:bg-white/5 rounded-md transition-colors"
                    >
                        <span className="text-primary">{'>'}</span>
                        {dictionary.navbar.profile}
                    </Link>
                    <Link
                        href="#experience"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm font-mono text-text-muted hover:text-white hover:bg-white/5 rounded-md transition-colors"
                    >
                        <span className="text-primary">{'>'}</span>
                        {dictionary.navbar.experience}
                    </Link>
                    <Link
                        href="#projects"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm font-mono text-text-muted hover:text-white hover:bg-white/5 rounded-md transition-colors"
                    >
                        <span className="text-primary">{'>'}</span>
                        {dictionary.navbar.projects}
                    </Link>
                    <Link
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm font-mono text-text-muted hover:text-white hover:bg-white/5 rounded-md transition-colors"
                    >
                        <span className="text-primary">{'>'}</span>
                        {dictionary.navbar.contact}
                    </Link>

                    <div className="mt-2 pt-2 border-t border-border-color/50 flex items-center justify-between px-4">
                        <span className="text-xs font-mono text-text-muted uppercase tracking-wider">{dictionary.navbar.language}</span>
                        <div className="flex items-center gap-3">
                            <Link href="en" className={`text-xs font-mono font-bold ${dictionary.language === 'en' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>EN</Link>
                            <Link href="es" className={`text-xs font-mono font-bold ${dictionary.language === 'es' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>ES</Link>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
}
