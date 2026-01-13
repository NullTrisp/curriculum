import React from 'react';
import { Dictionary } from '../dictionaries';
import Link from 'next/link';

interface NavbarProps {
  dictionary: Dictionary;
}

export default async function Navbar({ dictionary }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-mainframe-bg border-b border-border-color backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-3 border-b border-border-color/50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-primary flex items-center justify-center text-white font-bold font-mono text-xl rounded-sm">
            N
          </div>
          <div className="flex flex-col">
            <h1 className="text-white font-bold tracking-tight text-sm uppercase">Dev_Portfolio_Sys</h1>
            <span className="text-[10px] font-mono text-text-muted tracking-widest">ENTERPRISE EDITION V2.4</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 font-mono text-xs text-text-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>SYSTEM: ONLINE</span>
          </div>
          <div>ID: USER_8842</div>
          <div>SECURE_CONN</div>
          <div className="flex items-center gap-2">
            <span>{dictionary.navbar.language}:</span>
            <div className="flex items-center gap-1">
              <Link href="en" className={`hover:text-white transition-colors ${dictionary.language === 'en' ? 'text-white' : 'text-text-muted'}`}>EN</Link>
              <span className="opacity-20">/</span>
              <Link href="es" className={`hover:text-white transition-colors ${dictionary.language === 'es' ? 'text-white' : 'text-text-muted'}`}>ES</Link>
            </div>
          </div>
        </div>
      </div>
      <nav className="flex items-center gap-1 px-4 py-2 bg-panel-bg/50 border-b border-border-color overflow-x-auto">
        <Link href="#profile" className="px-4 py-1.5 text-xs font-mono font-medium text-text-muted hover:text-white hover:bg-white/5 transition-colors uppercase border border-transparent hover:border-border-color rounded-sm">
          {dictionary.navbar.profile}
        </Link>
        <Link href="#experience" className="px-4 py-1.5 text-xs font-mono font-medium text-text-muted hover:text-white hover:bg-white/5 transition-colors uppercase border border-transparent hover:border-border-color rounded-sm">
          {dictionary.navbar.experience}
        </Link>
        <Link href="#projects" className="px-4 py-1.5 text-xs font-mono font-medium text-text-muted hover:text-white hover:bg-white/5 transition-colors uppercase border border-transparent hover:border-border-color rounded-sm">
          {dictionary.navbar.projects}
        </Link>
        <Link href="#contact" className="px-4 py-1.5 text-xs font-mono font-medium text-text-muted hover:text-white hover:bg-white/5 transition-colors uppercase border border-transparent hover:border-border-color rounded-sm">
          {dictionary.navbar.contact}
        </Link>
      </nav>
    </header>
  );
}