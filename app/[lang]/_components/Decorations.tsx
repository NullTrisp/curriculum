import React from 'react';

export default function Decorations() {
    return (
        <>
            <div className="fixed left-4 top-1/2 -translate-y-1/2 hidden 2xl:flex flex-col gap-12 pointer-events-none z-0">
                <div className="w-px h-32 bg-gradient-to-b from-transparent via-border-color to-transparent"></div>
                <div className="text-[10px] font-mono text-border-color [writing-mode:vertical-lr] tracking-[0.3em] uppercase">
                    Mainframe_Access
                </div>
                <div className="w-px h-32 bg-gradient-to-b from-transparent via-border-color to-transparent"></div>
            </div>
            <div className="fixed right-4 top-1/2 -translate-y-1/2 hidden 2xl:flex flex-col gap-4 pointer-events-none z-0 items-center">
                <div className="w-1 h-1 rounded-full bg-border-color"></div>
                <div className="w-1 h-1 rounded-full bg-border-color"></div>
                <div className="w-1 h-1 rounded-full bg-primary animate-pulse"></div>
                <div className="w-1 h-1 rounded-full bg-border-color"></div>
                <div className="w-1 h-1 rounded-full bg-border-color"></div>
            </div>
        </>
    );
}
