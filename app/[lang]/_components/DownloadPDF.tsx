'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Dictionary } from '../dictionaries';

const PDFGenerator = dynamic(() => import('./PDFGenerator'), {
    ssr: false,
    loading: () => (
        <button className="group relative px-6 py-3 bg-primary/50 text-white text-sm font-mono font-bold tracking-wider uppercase transition-all retro-shadow cursor-wait">
            Loading...
        </button>
    ),
});

interface DownloadPDFProps {
    dictionary: Dictionary;
}

export default function DownloadPDF({ dictionary }: DownloadPDFProps) {
    return <PDFGenerator dictionary={dictionary} />;
}
