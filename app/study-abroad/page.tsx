import type { Metadata } from 'next';
import Link from 'next/link';
import { countries } from '@/lib/countries';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';
import CountryComparison from '@/components/sections/CountryComparison';
import { ArrowRight, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Study Abroad',
  description:
    'Expert study abroad guidance for UK, Canada, Australia, Ireland, USA, Germany, Malaysia, and Turkey. IELTS prep, admissions, scholarships, and student visa support.',
};

const services = [
  'University shortlisting & application management',
  'IELTS / PTE / CELPIP test preparation',
  'SOP & personal statement writing',
  'Scholarship identification & application',
  'Student visa application & documentation',
  'Pre-departure orientation & settlement support',
];

export default function StudyAbroadPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-paper pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-4">Study Abroad</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-8">
            Your world-class<br />
            <span className="text-brand-teal">education</span>,<br />
            engineered.
          </h1>
          <p className="text-xl text-brand-ink/60 max-w-xl leading-relaxed mb-10">
            From IELTS prep to visa approval — Aviva Consultants handles every step of your journey to the world&apos;s top universities across 8 destination countries.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg">Book Free Assessment</Button>
            <Button href="#destinations" variant="ghost" size="lg">View Destinations</Button>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-brand-teal py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-tight font-bold text-4xl text-brand-ink mb-6">Everything covered,<br />start to finish.</h2>
              <p className="text-brand-ink/70 leading-relaxed mb-8">
                We don&apos;t hand you a checklist and wish you luck. Our consultants work alongside you at every stage — from picking the right programs to landing in your new city.
              </p>
              <Button href="/contact" variant="dark" size="md">Start your journey →</Button>
            </div>
            <ul className="space-y-4">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <Check size={18} className="text-brand-ink mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-brand-ink/80">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Destinations grid */}
      <section id="destinations" className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-extrabold text-5xl md:text-6xl tracking-tight text-brand-ink mb-14">
            Choose your<br />destination.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/study-abroad/${country.slug}`}
                className="group relative block rounded-2xl border border-brand-ink/10 p-6 hover:border-transparent transition-all duration-300 overflow-hidden min-h-[180px]"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: country.color }}
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span className="text-4xl block mb-3">{country.emoji}</span>
                  <h3 className="font-tight font-bold text-xl text-brand-ink mb-1.5">{country.name}</h3>
                  <p className="text-xs text-brand-ink/50 line-clamp-2 leading-relaxed">{country.tagline}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-ink/40 group-hover:text-brand-ink/70">
                    Explore <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CountryComparison />

      <CTABlock />
    </>
  );
}
