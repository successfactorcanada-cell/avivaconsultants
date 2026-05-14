import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';
import { Check, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Immigration Services',
  description:
    'Work permits, Express Entry, PR pathways, family sponsorship, and citizenship-by-investment routing. Expert Canadian immigration services from Winnipeg.',
};

const services = [
  {
    title: 'Work Permits',
    color: '#F5A623',
    desc: 'Open and closed work permits, LMIA applications, intra-company transfers, and Post-Graduate Work Permits (PGWP). We maximize your eligibility and minimize processing time.',
    points: ['Open work permits (spouse, dependent)', 'Employer-specific work permits + LMIA', 'PGWP for international graduates', 'Bridging open work permits (BOWP)', 'Rural and Northern Immigration Pilot'],
  },
  {
    title: 'Express Entry & PR',
    color: '#2EC4B6',
    desc: 'Canada\'s primary economic immigration system. We optimize your CRS score, align job offers, and guide you through Federal Skilled Worker, Federal Skilled Trades, or Canadian Experience Class streams.',
    points: ['CRS score optimization strategy', 'Express Entry profile creation and management', 'Provincial Nominee Programs (PNP)', 'Atlantic Immigration Program', 'Rural and Northern Immigration Pilot'],
  },
  {
    title: 'Family Sponsorship',
    color: '#FFCA28',
    desc: 'Sponsor your spouse, partner, children, parents, or grandparents to come to Canada. We handle every form, document, and deadline so you can focus on what matters — reuniting with family.',
    points: ['Spousal and common-law partner sponsorship', 'Dependent children sponsorship', 'Parents and Grandparents Program (PGP)', 'Super Visa applications', 'Humanitarian & Compassionate applications'],
  },
  {
    title: 'Citizenship & Travel Documents',
    color: '#7B5EA7',
    desc: 'From Canadian citizenship applications to urgent travel document requests, we manage the administrative complexity so nothing delays your status or travel.',
    points: ['Canadian citizenship applications', 'Citizenship test preparation', 'Permanent resident travel documents (PRTD)', 'Renunciation of citizenship', 'Proof of citizenship certificates'],
  },
];

const stats = [
  { n: '95%', label: 'Visa approval rate' },
  { n: '100+', label: 'Immigration files handled' },
  { n: '6+', label: 'Immigration streams' },
  { n: '5+', label: 'Years of experience' },
];

export default function ImmigrationPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-midnight pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-paper/40 uppercase tracking-widest mb-4">Immigration Services</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-paper leading-[0.9] mb-8">
            Your new home<br />
            <span className="text-brand-amber italic">awaits.</span>
          </h1>
          <p className="text-xl text-brand-paper/60 max-w-xl leading-relaxed mb-10">
            From work permits to permanent residency and citizenship — Aviva Consultants provides expert, RCIC-partnered immigration guidance that navigates Canada&apos;s complex immigration system on your behalf.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg">Book Immigration Consultation</Button>
            <Button href="#services" variant="ghost" size="lg" className="border-brand-paper/30 text-brand-paper hover:bg-brand-paper hover:text-brand-ink">
              View Services
            </Button>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-brand-amber py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-tight font-bold text-4xl text-brand-ink">{s.n}</p>
                <p className="text-brand-ink/60 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl md:text-5xl text-brand-ink mb-14">
            Complete immigration<br />coverage.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-brand-ink/8 p-8 hover:border-transparent transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-2xl mb-6 flex items-center justify-center"
                  style={{ backgroundColor: service.color }}
                >
                  <ArrowRight size={18} className="text-brand-ink" aria-hidden="true" />
                </div>
                <h3 className="font-tight font-bold text-2xl text-brand-ink mb-3">{service.title}</h3>
                <p className="text-brand-ink/60 text-sm leading-relaxed mb-6">{service.desc}</p>
                <ul className="space-y-2">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-brand-ink/70">
                      <Check size={14} className="shrink-0 mt-0.5 text-brand-ink/40" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="/contact" variant="ghost" size="sm">
                    Enquire →
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance note */}
      <section className="py-16 bg-brand-paper border-t border-brand-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-brand-ink/5 border border-brand-ink/8 p-8 md:p-12 max-w-3xl">
            <h3 className="font-tight font-bold text-2xl text-brand-ink mb-4">RCIC-Partnered. Fully Regulated.</h3>
            <p className="text-brand-ink/60 leading-relaxed mb-4">
              All regulated immigration advice at Aviva Consultants is provided through or reviewed by Regulated Canadian Immigration Consultants (RCICs) who are members in good standing with the College of Immigration and Citizenship Consultants (CICC). This ensures full compliance with Canadian immigration law.
            </p>
            <p className="text-brand-ink/60 leading-relaxed">
              For UK and Australian immigration files, we partner with OISC and MARA licensed representatives respectively. You will always know which licensed professional is managing your file.
            </p>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
