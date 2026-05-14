import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { countries, getCountryBySlug } from '@/lib/countries';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';
import { Check, Clock, ArrowLeft } from 'lucide-react';

interface Props {
  params: { country: string };
}

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = getCountryBySlug(params.country);
  if (!country) return {};
  return {
    title: `Study in ${country.name}`,
    description: country.tagline + ' ' + country.blurb,
    openGraph: {
      title: `Study in ${country.name} | Aviva Consultants`,
      description: country.blurb,
    },
  };
}

const programs = [
  { name: 'Business & Management',   icon: '💼' },
  { name: 'Engineering & Technology', icon: '⚙️' },
  { name: 'Healthcare & Medicine',    icon: '🏥' },
  { name: 'Information Technology',   icon: '💻' },
];

export default function CountryPage({ params }: Props) {
  const country = getCountryBySlug(params.country);
  if (!country) notFound();

  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ backgroundColor: country.color }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/study-abroad"
            className="inline-flex items-center gap-2 text-brand-ink/60 hover:text-brand-ink text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Study Abroad
          </Link>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <span className="text-8xl block mb-4" role="img" aria-label={country.name + ' flag'}>
                {country.emoji}
              </span>
              <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-4">
                Study in<br />{country.name}
              </h1>
              <p className="text-xl text-brand-ink/70 max-w-lg">{country.tagline}</p>
            </div>
            <div className="shrink-0">
              <Button
                href={`/contact?destination=${country.slug}`}
                variant="dark"
                size="lg"
              >
                Book Assessment for {country.name}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why this country */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-ink mb-12">
            Why {country.name}?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {country.whyStudy.map((item, i) => (
              <div key={i} className="bg-brand-paper border border-brand-ink/8 rounded-2xl p-8">
                <div
                  className="w-10 h-10 rounded-xl mb-5 flex items-center justify-center font-bold text-sm text-brand-ink"
                  style={{ backgroundColor: country.color }}
                >
                  0{i + 1}
                </div>
                <h3 className="font-tight font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-brand-ink/60 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular programs */}
      <section className="py-20 bg-brand-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-paper mb-12">Popular Programs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {programs.map((p) => (
              <div
                key={p.name}
                className="bg-brand-paper/5 border border-brand-paper/10 rounded-2xl p-6 text-center hover:bg-brand-paper/10 transition-colors"
              >
                <span className="text-4xl block mb-3" role="img" aria-hidden="true">{p.icon}</span>
                <p className="text-brand-paper font-medium text-sm">{p.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-tight font-bold text-4xl text-brand-ink mb-8">Requirements Checklist</h2>
              <ul className="space-y-3">
                {country.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: country.color }}
                    >
                      <Check size={11} className="text-brand-ink" aria-hidden="true" />
                    </div>
                    <span className="text-brand-ink/80 text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-5 rounded-2xl bg-brand-ink/5 border border-brand-ink/8">
                <p className="text-sm font-semibold text-brand-ink mb-1">IELTS / Language Requirement</p>
                <p className="text-brand-ink/60 text-sm">{country.ieltsScore}</p>
                <p className="text-sm font-semibold text-brand-ink mt-3 mb-1">Estimated Tuition</p>
                <p className="text-brand-ink/60 text-sm">{country.tuitionRange}</p>
              </div>
            </div>
            <div>
              <h2 className="font-tight font-bold text-4xl text-brand-ink mb-8">Your Timeline</h2>
              <div className="space-y-4">
                {country.timeline.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                      style={{ backgroundColor: country.color }}
                    >
                      {step.step}
                    </div>
                    <div>
                      <p className="font-semibold text-brand-ink">{step.title}</p>
                      <p className="text-sm text-brand-ink/50 flex items-center gap-1 mt-0.5">
                        <Clock size={12} aria-hidden="true" /> {step.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Country-specific CTA */}
      <section className="py-16 bg-brand-paper border-t border-brand-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h2 className="font-tight font-bold text-3xl text-brand-ink mb-2">
              Ready to study in {country.name}?
            </h2>
            <p className="text-brand-ink/60">Book your free assessment and we&apos;ll map out your exact pathway.</p>
          </div>
          <Button
            href={`/contact?destination=${country.slug}`}
            variant="primary"
            size="lg"
          >
            Book Free Assessment
          </Button>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
