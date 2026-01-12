import React from 'react';

export default function Footer() {
    return (
        <footer className="border-t border-border-color bg-panel-bg/50 py-6 px-6 md:px-12 text-xs font-mono text-text-muted">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-600"></span>
                    <span>© 2024 SYSTEM_ARCHITECT. ALL RIGHTS RESERVED.</span>
                </div>
                <div className="flex gap-6">
                    <a className="hover:text-primary transition-colors uppercase" href="#">[ Github ]</a>
                    <a className="hover:text-primary transition-colors uppercase" href="#">[ LinkedIn ]</a>
                    <a className="hover:text-primary transition-colors uppercase" href="#">[ Twitter ]</a>
                </div>
                <div>
                    SYS_BUILD: 4A7F92 // STABLE
                </div>
            </div>
        </footer>
    );
}
