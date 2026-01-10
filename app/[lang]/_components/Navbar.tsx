import React from 'react';
import { getDictionary, Locale } from '../dictionaries';
import NavbarClient from './NavbarClient';

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function Navbar({ params }: PageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  const navItems = [
    { label: dictionary.home, href: `/${lang}` },
    { label: dictionary.about, href: `${lang}/about` },
    { label: dictionary.services, href: `${lang}/services` },
    { label: dictionary.contact, href: `${lang}/contact` },
  ];

  return <NavbarClient navItems={navItems} />;
}