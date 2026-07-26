'use client';

import React, { useEffect, useState } from 'react';

export default function Decorations() {
    const [activeSection, setActiveSection] = useState('profile');

    const sections = ['profile', 'experience', 'education', 'skills', 'projects'];

    useEffect(() => {
        const handleScroll = () => {
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 300 && rect.bottom >= 300;
                }
                return false;
            });

            if (current) {
                setActiveSection(current);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <div className="fixed left-4 top-1/2 -translate-y-1/2 hidden 2xl:flex flex-col gap-12 pointer-events-none z-0">
                <div className="w-px h-32 bg-gradient-to-b from-transparent via-border-color to-transparent"></div>
                <div className="text-[10px] font-mono text-border-color [writing-mode:vertical-lr] tracking-[0.3em] uppercase">
                    Mainframe_Access
                </div>
                <div className="w-px h-32 bg-gradient-to-b from-transparent via-border-color to-transparent"></div>
            </div>

            <div className="fixed right-4 top-1/2 -translate-y-1/2 hidden 2xl:flex flex-col gap-4 z-50 items-center">
                {sections.map((section) => (
                    <button
                        key={section}
                        className={`w-3 h-3 rounded-full transition-all duration-300 flex items-center justify-center group relative ${activeSection === section
                            ? 'bg-primary scale-125'
                            : 'bg-border-color'
                            }`}
                    >
                        {activeSection === section && (
                            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50"></span>
                        )}
                    </button>
                ))}
            </div>
        </>
    );
}
