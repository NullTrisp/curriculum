import { IllustrationProps, svgProps } from "./shared";

export function TusMcpIllustration({ className }: IllustrationProps) {
  return (
    <svg {...svgProps} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tus-glow" x1="0" y1="0" x2="220" y2="300">
          <stop stopColor="#1d4ed8" stopOpacity="0.34" />
          <stop offset="1" stopColor="#0891b2" stopOpacity="0.2" />
        </linearGradient>
        <pattern id="tus-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#334155" strokeOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="220" height="300" fill="url(#tus-glow)" />
      <rect width="220" height="300" fill="url(#tus-grid)" />
      <circle cx="109" cy="151" r="76" fill="#2563eb" fillOpacity="0.08" />

      <rect x="56" y="78" width="104" height="144" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
      <rect x="68" y="91" width="80" height="24" rx="5" fill="#0f172a" stroke="#334155" />
      <circle cx="78" cy="103" r="3" fill="#22c55e" />
      <path d="M88 99h32M88 106h48" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />

      <path d="M76 136C88 126 96 144 108 137S126 128 140 139" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
      <circle cx="76" cy="136" r="3.5" fill="#3b82f6" />
      <circle cx="108" cy="137" r="3.5" fill="#22d3ee" />
      <circle cx="140" cy="139" r="3.5" fill="#3b82f6" />
      <path d="M76 151h64M76 158h42" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

      <rect x="77" y="174" width="62" height="27" rx="5" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" />
      <path d="M84 174v-8h43l8 8M84 184h45" stroke="#67e8f9" strokeWidth="2" strokeLinejoin="round" />
      <rect x="87" y="177" width="15" height="6" rx="1" fill="#0f172a" />
      <rect x="106" y="177" width="15" height="6" rx="1" fill="#0f172a" />
      <circle cx="91" cy="201" r="5" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" />
      <circle cx="126" cy="201" r="5" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" />

      <path d="M160 150h9" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="187" cy="150" r="24" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="180" cy="155" r="7" stroke="#67e8f9" strokeWidth="1.5" />
      <circle cx="195" cy="155" r="7" stroke="#67e8f9" strokeWidth="1.5" />
      <path d="M180 155l6-12 9 12m-9-12h8m-8 0 5 12m-1-16h5" stroke="#67e8f9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="187" cy="150" r="32" stroke="#3b82f6" strokeOpacity="0.2" />
    </svg>
  );
}
