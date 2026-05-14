'use client';

interface FlagProps {
  className?: string;
}

export function FlagCA({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="15" height="40" fill="#FF0000" />
      <rect x="15" width="30" height="40" fill="#FFFFFF" />
      <rect x="45" width="15" height="40" fill="#FF0000" />
      <path d="M30 8 L32 16 L40 16 L34 22 L36 30 L30 26 L24 30 L26 22 L20 16 L28 16 Z" fill="#FF0000" />
    </svg>
  );
}

export function FlagGB({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0 L30 40 M0 20 L60 20" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M30 0 L30 40 M0 20 L60 20" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export function FlagAU({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#00008B" />
      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#CC0001" strokeWidth="3" />
      <path d="M15 0 L15 20 M0 10 L30 10" stroke="#FFFFFF" strokeWidth="7" />
      <path d="M15 0 L15 20 M0 10 L30 10" stroke="#CC0001" strokeWidth="3" />
      <circle cx="45" cy="30" r="3" fill="#FFFFFF" />
      <circle cx="52" cy="22" r="2" fill="#FFFFFF" />
      <circle cx="52" cy="35" r="2" fill="#FFFFFF" />
      <circle cx="40" cy="22" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export function FlagIE({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="20" height="40" fill="#169B62" />
      <rect x="20" width="20" height="40" fill="#FFFFFF" />
      <rect x="40" width="20" height="40" fill="#FF883E" />
    </svg>
  );
}

export function FlagUS({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#B22234" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="0" y={i * 6 + 3} width="60" height="3" fill="#FFFFFF" />
      ))}
      <rect width="25" height="22" fill="#3C3B6E" />
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 5 + 2.5}
            cy={row * 4.5 + 2.5}
            r="1.2"
            fill="#FFFFFF"
          />
        ))
      )}
    </svg>
  );
}

export function FlagDE({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="13.3" fill="#000000" />
      <rect y="13.3" width="60" height="13.3" fill="#DD0000" />
      <rect y="26.6" width="60" height="13.4" fill="#FFCE00" />
    </svg>
  );
}

export function FlagMY({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#CC0001" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} y={i * 5.7} width="60" height="2.85" fill="#FFFFFF" />
      ))}
      <rect width="30" height="22" fill="#010066" />
      <circle cx="12" cy="11" r="6" fill="#FFD700" />
      <circle cx="14" cy="11" r="4.5" fill="#010066" />
      <path d="M20 8 L21.5 11 L24 11 L22 13 L23 16 L20 14 L17 16 L18 13 L16 11 L18.5 11 Z" fill="#FFD700" />
    </svg>
  );
}

export function FlagTR({ className = 'w-8 h-6' }: FlagProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#E30A17" />
      <circle cx="24" cy="20" r="10" fill="#FFFFFF" />
      <circle cx="27" cy="20" r="7.5" fill="#E30A17" />
      <path d="M36 17 L37.5 20 L36 23 L40 21 L44 23 L42 20 L44 17 L40 19 Z" fill="#FFFFFF" />
    </svg>
  );
}

export const flagComponents: Record<string, React.FC<FlagProps>> = {
  canada:  FlagCA,
  uk:      FlagGB,
  australia: FlagAU,
  ireland: FlagIE,
  usa:     FlagUS,
  germany: FlagDE,
  malaysia: FlagMY,
  turkey:  FlagTR,
};
