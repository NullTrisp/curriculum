import React from 'react';
import { Dictionary } from '../dictionaries';
import Link from 'next/link';
import MobileMenu from './MobileMenu';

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

        <div className="hidden md:flex items-center gap-4 lg:gap-8 font-mono text-xs text-text-muted">
          <nav className="flex items-center gap-3 mr-3 pr-3 border-r border-border-color lg:gap-6 lg:mr-6 lg:pr-6">
            <Link href="#profile" className="hover:text-white transition-colors uppercase hover:underline underline-offset-4 decoration-primary">{dictionary.navbar.profile}</Link>
            <Link href="#experience" className="hover:text-white transition-colors uppercase hover:underline underline-offset-4 decoration-primary">{dictionary.navbar.experience}</Link>
            <Link href="#projects" className="hover:text-white transition-colors uppercase hover:underline underline-offset-4 decoration-primary">{dictionary.navbar.projects}</Link>
            <Link href="#contact" className="hover:text-white transition-colors uppercase hover:underline underline-offset-4 decoration-primary">{dictionary.navbar.contact}</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>SYSTEM: ONLINE</span>
          </div>
          <div className="hidden xl:block">ID: USER_8842</div>
          <div className="flex items-center gap-2">
            <span>{dictionary.navbar.language}:</span>
            <div className="flex items-center gap-1">
              <Link href="en" className={`hover:text-white transition-colors ${dictionary.language === 'en' ? 'text-white' : 'text-text-muted'}`}>EN</Link>
              <span className="opacity-20">/</span>
              <Link href="es" className={`hover:text-white transition-colors ${dictionary.language === 'es' ? 'text-white' : 'text-text-muted'}`}>ES</Link>
            </div>
          </div>
        </div>

        <MobileMenu dictionary={dictionary} />
      </div>
    </header>
  );
}