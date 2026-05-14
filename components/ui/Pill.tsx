import { type ReactNode } from 'react';
import { clsx } from 'clsx';

type PillColor = 'amber' | 'teal' | 'violet' | 'gold' | 'rose' | 'ink' | 'paper';

interface PillProps {
  children: ReactNode;
  className?: string;
  color?: PillColor;
}

const colorMap: Record<PillColor, string> = {
  amber:  'bg-brand-amber text-brand-ink',
  teal:   'bg-brand-teal text-brand-ink',
  violet: 'bg-brand-violet text-white',
  gold:   'bg-brand-gold text-brand-ink',
  rose:   'bg-brand-rose text-white',
  ink:    'bg-brand-ink text-brand-paper',
  paper:  'bg-brand-paper text-brand-ink border border-brand-ink/10',
};

export default function Pill({ children, className, color = 'paper' }: PillProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium',
        colorMap[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
