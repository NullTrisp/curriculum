'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Dictionary } from '../dictionaries';
import { CVDocument } from './CVDocument';

const PDFDownloadLink = dynamic(
    () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
    {
        ssr: false,
        loading: () => (
            <button className="group relative px-6 py-3 bg-primary/50 text-white text-sm font-mono font-bold tracking-wider uppercase transition-all retro-shadow cursor-wait">
                Loading...
            </button>
        ),
    }
);

interface DownloadPDFProps {
    dictionary: Dictionary;
}

export default function DownloadPDF({ dictionary }: DownloadPDFProps) {
    return (
        <PDFDownloadLink
            document={<CVDocument dictionary={dictionary} />}
            fileName="cv_nicolas_calvache.pdf"
            className="group relative px-6 py-3 bg-primary hover:bg-primary-dark text-white text-sm font-mono font-bold tracking-wider uppercase transition-all retro-shadow active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer flex items-center gap-2"
        >
            {({ blob, url, loading, error }: any) =>
                loading ? 'Loading Document...' : dictionary.profile.downloadCV
            }
        </PDFDownloadLink>
    );
}
