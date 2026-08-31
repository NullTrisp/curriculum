import { IllustrationProps, svgProps } from "./shared";

export function ReadlerIllustration({ className }: IllustrationProps) {
  return (
    <svg {...svgProps} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="readler-glow" x1="0" y1="0" x2="220" y2="300">
          <stop stopColor="#1d4ed8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0891b2" stopOpacity="0.2" />
        </linearGradient>
        <pattern id="readler-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#334155" strokeOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="220" height="300" fill="url(#readler-glow)" />
      <rect width="220" height="300" fill="url(#readler-grid)" />
      <circle cx="110" cy="150" r="76" fill="#1d4ed8" fillOpacity="0.08" />

      <rect x="55" y="61" width="110" height="178" rx="13" fill="#1e293b" stroke="#64748b" strokeWidth="2" />

      <g transform="translate(0 -14)">
        <path d="M73 112c15-6 25-3 37 4v73c-12-7-22-10-37-4z" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.5" />
        <path d="M147 112c-15-6-25-3-37 4v73c12-7 22-10 37-4z" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.5" />
        <path d="M110 116v73" stroke="#475569" />
        <path d="M82 127h19M82 136h20M82 145h14M119 127h19M119 136h17M119 145h20M82 158h18M119 158h15" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <path d="M93 185v-15l5 4 5-4v18" fill="#1d4ed8" stroke="#67e8f9" strokeWidth="1.5" strokeLinejoin="round" />

        <rect x="71" y="203" width="28" height="13" rx="4" fill="#312e81" stroke="#a78bfa" />
        <rect x="101" y="203" width="28" height="13" rx="4" fill="#164e63" stroke="#67e8f9" />
        <rect x="131" y="203" width="24" height="13" rx="4" fill="#1e3a8a" stroke="#60a5fa" />
        <text x="77" y="212" fill="#ddd6fe" fontFamily="monospace" fontSize="6">EPUB</text>
        <text x="107" y="212" fill="#cffafe" fontFamily="monospace" fontSize="6">CBZ</text>
        <text x="137" y="212" fill="#dbeafe" fontFamily="monospace" fontSize="6">PDF</text>
      </g>

      <path d="M165 143h8" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M181 151c-8 0-12-4-12-10 0-5 4-9 9-10 2-8 9-13 17-13 10 0 18 7 19 17 5 1 8 5 8 10 0 6-5 11-11 11h-30" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.5" transform="translate(-8 0)" />
      <path d="m180 141 6-6 6 6m-6-6v15" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="186" cy="142" r="27" stroke="#1d4ed8" strokeOpacity="0.2" />
    </svg>
  );
}
