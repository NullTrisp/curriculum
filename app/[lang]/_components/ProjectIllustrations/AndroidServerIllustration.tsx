import { IllustrationProps, svgProps } from "./shared";

export function AndroidServerIllustration({ className }: IllustrationProps) {
  return (
    <svg {...svgProps} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="android-glow" x1="0" y1="0" x2="220" y2="300">
          <stop stopColor="#1d4ed8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0891b2" stopOpacity="0.16" />
        </linearGradient>
        <pattern id="android-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#334155" strokeOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="220" height="300" fill="url(#android-glow)" />
      <rect width="220" height="300" fill="url(#android-grid)" />
      <rect x="76" y="87" width="68" height="126" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
      <rect x="103" y="96" width="14" height="4" rx="2" fill="#64748b" />
      <text x="88" y="126" fill="#67e8f9" fontFamily="monospace" fontSize="7">&gt; ubuntu</text>
      <text x="88" y="143" fill="#3b82f6" fontFamily="monospace" fontSize="7">ssh: ready</text>
      <text x="88" y="160" fill="#22c55e" fontFamily="monospace" fontSize="7">tunnel: on</text>
      <circle cx="110" cy="193" r="4" stroke="#64748b" />
      <path d="M144 150H170" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="174" cy="150" r="20" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="174" cy="150" r="5" fill="#3b82f6" />
      <circle cx="174" cy="150" r="28" stroke="#3b82f6" strokeOpacity="0.25" />
    </svg>
  );
}
