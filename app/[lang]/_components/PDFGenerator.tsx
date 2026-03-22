'use client';

import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { CVDocument } from './CVDocument';
import { Dictionary } from '../dictionaries';

export default function PDFGenerator({ dictionary }: { dictionary: Dictionary }) {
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
