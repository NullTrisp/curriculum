import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "./_components/Navbar";
import { getDictionary, Locale } from './dictionaries';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ['400', '500', '600'],
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  const baseUrl = 'https://nicolas-calvache.com';

  return {
    title: dictionary.title,
    description: dictionary.description,
    keywords: ['Nicolás', 'Developer', 'Portfolio', 'Curriculum', 'Software Engineer', 'Full Stack'],
    authors: [{ name: 'Nicolás' }],
    alternates: {
      canonical: `${baseUrl}/${lang}`,
      languages: {
        'en': `${baseUrl}/en`,
        'es': `${baseUrl}/es`,
        'x-default': `${baseUrl}/en`,
      },
    },
    openGraph: {
      title: dictionary.title,
      description: dictionary.description,
      url: `${baseUrl}/${lang}`,
      siteName: dictionary.title,
      locale: lang,
      type: 'website',
      images: [
        {
          url: `${baseUrl}/profile.jpg`,
          width: 800,
          height: 600,
          alt: `${dictionary.title} Profile`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dictionary.title,
      description: dictionary.description,
      images: [`${baseUrl}/profile.jpg`],
    },
  };
}

import Decorations from "./_components/Decorations";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<any>;
}>) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return (
    <html lang={lang} className="scroll-smooth">
      <body
        className={`${inter.variable} ${ibmPlexMono.variable} antialiased bg-mainframe-bg text-slate-300 min-h-screen selection:bg-primary selection:text-white overflow-x-hidden`}
      >
        <div className="fixed inset-0 bg-grid z-0 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col min-h-screen max-w-7xl mx-auto border-x border-border-color bg-mainframe-bg/95 shadow-2xl">
          <Navbar dictionary={dictionary} />
          {children}
        </div>
        <Decorations />
      </body>
    </html>
  );
}
