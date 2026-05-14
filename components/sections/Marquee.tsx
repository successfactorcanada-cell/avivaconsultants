import { FlagCA, FlagGB, FlagAU, FlagIE, FlagUS, FlagDE, FlagMY, FlagTR } from '@/components/illustrations/flags';

const items = [
  { country: 'Canada',         Flag: FlagCA },
  { country: 'United Kingdom', Flag: FlagGB },
  { country: 'Australia',      Flag: FlagAU },
  { country: 'Ireland',        Flag: FlagIE },
  { country: 'United States',  Flag: FlagUS },
  { country: 'Germany',        Flag: FlagDE },
  { country: 'Malaysia',       Flag: FlagMY },
  { country: 'Turkey',         Flag: FlagTR },
];

function MarqueeItem({ country, Flag }: { country: string; Flag: React.FC<{ className?: string }> }) {
  return (
    <span className="inline-flex items-center gap-3 shrink-0 px-6">
      <Flag className="w-8 h-6 rounded-sm overflow-hidden shrink-0" />
      <span className="font-tight font-bold text-lg text-brand-paper whitespace-nowrap">
        {country}
      </span>
      <span className="text-brand-amber text-2xl leading-none" aria-hidden="true">•</span>
    </span>
  );
}

export default function Marquee() {
  return (
    <section
      className="bg-brand-ink overflow-hidden py-5 border-y border-brand-paper/5"
      aria-label="Destination countries"
    >
      <div
        className="flex w-max animate-marquee marquee-track"
        aria-hidden="true"
      >
        {/* Doubled for seamless loop */}
        {[...items, ...items].map((item, i) => (
          <MarqueeItem key={i} country={item.country} Flag={item.Flag} />
        ))}
      </div>
      {/* Accessible list for screen readers */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.country}>{item.country}</li>
        ))}
      </ul>
    </section>
  );
}
