export default function GlobeOrbit({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer orbit ring */}
      <ellipse cx="260" cy="260" rx="240" ry="80" stroke="#F5A623" strokeWidth="2" strokeDasharray="8 6" opacity="0.5" />
      {/* Globe body */}
      <circle cx="260" cy="260" r="130" fill="#0E1E3D" />
      <circle cx="260" cy="260" r="130" fill="url(#globeGrad)" opacity="0.8" />
      {/* Globe grid lines */}
      <ellipse cx="260" cy="260" rx="130" ry="52" stroke="#F5A623" strokeWidth="1.5" opacity="0.3" />
      <ellipse cx="260" cy="260" rx="130" ry="100" stroke="#F5A623" strokeWidth="1.5" opacity="0.2" />
      <line x1="260" y1="130" x2="260" y2="390" stroke="#F5A623" strokeWidth="1.5" opacity="0.3" />
      <line x1="130" y1="260" x2="390" y2="260" stroke="#F5A623" strokeWidth="1.5" opacity="0.3" />
      {/* Continents simplified */}
      <path d="M210 210 Q230 200 250 215 Q265 225 255 245 Q240 260 220 250 Q200 238 210 210Z" fill="#F5A623" opacity="0.7" />
      <path d="M275 230 Q295 215 315 225 Q330 235 320 255 Q308 268 290 260 Q272 248 275 230Z" fill="#F5A623" opacity="0.5" />
      <path d="M225 270 Q245 258 265 268 Q278 276 270 292 Q256 305 238 298 Q220 288 225 270Z" fill="#FFCA28" opacity="0.6" />
      {/* Globe outline */}
      <circle cx="260" cy="260" r="130" stroke="#F5A623" strokeWidth="2" />

      {/* Passport orbiting — top right */}
      <g transform="translate(380, 130) rotate(-20)">
        <rect x="-22" y="-16" width="44" height="32" rx="4" fill="#FFCA28" />
        <rect x="-16" y="-10" width="32" height="20" rx="2" fill="#0E1E3D" />
        <circle cx="0" cy="0" r="7" fill="#F5A623" />
        <text x="0" y="3.5" textAnchor="middle" fill="#0E1E3D" fontSize="8" fontWeight="bold">CA</text>
      </g>

      {/* Graduation cap — bottom right */}
      <g transform="translate(400, 350)">
        <polygon points="0,-20 22,0 0,8 -22,0" fill="#2EC4B6" />
        <rect x="-6" y="0" width="12" height="16" rx="1" fill="#2EC4B6" />
        <circle cx="0" cy="-20" r="4" fill="#0D1321" />
        <line x1="22" y1="0" x2="28" y2="14" stroke="#FFCA28" strokeWidth="2" />
        <circle cx="28" cy="14" r="4" fill="#FFCA28" />
      </g>

      {/* Briefcase — bottom left */}
      <g transform="translate(120, 370)">
        <rect x="-20" y="-14" width="40" height="28" rx="4" fill="#E05C6F" />
        <rect x="-8" y="-20" width="16" height="8" rx="2" fill="#E05C6F" stroke="#0D1321" strokeWidth="1.5" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#0D1321" strokeWidth="1.5" />
        <rect x="-4" y="-4" width="8" height="8" rx="2" fill="#0D1321" />
      </g>

      {/* Airplane — top left */}
      <g transform="translate(130, 150) rotate(45)">
        <path d="M0,-28 L8,-8 L28,0 L8,8 L0,28 L0,8 L-20,16 L-20,-16 L0,-8 Z" fill="#7B5EA7" />
      </g>

      {/* Sparkles */}
      <circle cx="180" cy="160" r="4" fill="#FFCA28" opacity="0.8" />
      <circle cx="360" cy="160" r="3" fill="#F5A623" opacity="0.9" />
      <circle cx="340" cy="390" r="5" fill="#2EC4B6" opacity="0.7" />
      <circle cx="160" cy="320" r="3.5" fill="#E05C6F" opacity="0.8" />
      <circle cx="440" cy="280" r="3" fill="#FFCA28" opacity="0.6" />
      <circle cx="80" cy="240" r="2.5" fill="#7B5EA7" opacity="0.7" />

      <defs>
        <radialGradient id="globeGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#142d5e" />
          <stop offset="100%" stopColor="#050f1f" />
        </radialGradient>
      </defs>
    </svg>
  );
}
