import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';
import { Check, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Business & Investment Migration',
  description:
    'Investor visas, startup visa programs, Golden Visas, and business setup consultancy in Canada, UK, UAE, and Turkey. Expert guidance for entrepreneurs and investors.',
};

const visaPrograms = [
  {
    name: 'Canada Start-Up Visa',
    countries: ['Canada'],
    desc: 'The Canada Start-Up Visa program links immigrant entrepreneurs with private sector organizations that have the experience to support the development of innovative businesses. Requirements: letter of support from a designated organization, language proficiency (CLB 5+), and sufficient funds.',
    requirements: ['Innovative business concept', 'Letter from designated incubator/VC/angel network', 'Language: CLB 5+ (IELTS 5.0+)', 'Settlement funds (~CAD 13,000 for single applicant)', 'Ownership stake in the business'],
    color: '#F5A623',
  },
  {
    name: 'UK Innovator Founder Visa',
    countries: ['UK'],
    desc: "The UK's flagship entrepreneur visa for innovative, viable, and scalable business ideas endorsed by an approved UK endorsing body. Leads to settlement after 3 years. No minimum investment requirement — merit-based.",
    requirements: ['Endorsed innovative business idea', 'UK-approved endorsing body letter', 'English language B2+', 'Adequate maintenance funds (£1,270+)', 'Must be a genuine founder'],
    color: '#2EC4B6',
  },
  {
    name: 'UAE Golden Visa',
    countries: ['UAE'],
    desc: 'A 10-year renewable UAE residency for investors, entrepreneurs, and specialized talent. The investor pathway requires a minimum property investment of AED 2 million or a public investment of AED 2 million.',
    requirements: ['Property investment AED 2M+ OR public fund investment AED 2M+', 'Valid UAE-recognized qualifications', 'Active business with annual revenue AED 1M+ (entrepreneur route)', 'Clean criminal record'],
    color: '#FFCA28',
  },
  {
    name: 'Turkey Citizenship by Investment',
    countries: ['Turkey'],
    desc: "Turkey's investment citizenship program is one of the most accessible globally — a minimum real estate investment of $400,000 USD grants full Turkish citizenship within 3–6 months, including the right to visa-free travel to 110+ countries.",
    requirements: ['Real estate investment: USD 400,000+', 'Hold investment for minimum 3 years', 'Clean criminal record', 'Valid health insurance', 'No prior denial from Turkish authorities'],
    color: '#E05C6F',
  },
];

const businessServices = [
  'Business plan development for visa applications',
  'Endorsing body introductions (UK) and designated organization matching (Canada)',
  'Incorporation and business registration in target country',
  'Banking setup and financial structuring',
  'Office space sourcing and operational setup',
  'Ongoing compliance and renewals management',
];

export default function BusinessInvestmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-rose pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-ink/60 uppercase tracking-widest mb-4">Business & Investment Migration</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-8">
            Your capital.<br />
            <span className="italic">Your</span> country.<br />
            Your choice.
          </h1>
          <p className="text-xl text-brand-ink/70 max-w-xl leading-relaxed mb-10">
            We help investors, entrepreneurs, and high-net-worth individuals navigate investor visa programs, startup visas, Golden Visas, and business setup in Canada, the UK, UAE, and Turkey.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="dark" size="lg">Book Investment Consultation</Button>
            <Button href="#programs" variant="ghost" size="lg">View Programs</Button>
          </div>
        </div>
      </section>

      {/* Why invest through Aviva */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-tight font-bold text-4xl text-brand-ink mb-6">
                Why business migration<br />through Aviva?
              </h2>
              <p className="text-brand-ink/60 leading-relaxed mb-6">
                Investor and business visas are among the most complex immigration streams in the world. A single documentation error or missed deadline can mean a multi-year delay or permanent refusal. Our team combines immigration law expertise with real-world business experience to guide you through every step.
              </p>
              <p className="text-brand-ink/60 leading-relaxed mb-8">
                We work with a network of RCIC-regulated consultants, UK OISC advisors, and licensed business advisors in each jurisdiction to ensure every application is fully compliant and optimally positioned.
              </p>
              <Button href="/contact" variant="primary" size="md">Talk to a specialist →</Button>
            </div>
            <ul className="space-y-4">
              {businessServices.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-teal flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={11} className="text-brand-ink" aria-hidden="true" />
                  </div>
                  <span className="text-brand-ink/80 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Visa programs */}
      <section id="programs" className="py-20 bg-brand-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-paper mb-14">Investor & Business Visa Programs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {visaPrograms.map((program) => (
              <div
                key={program.name}
                className="rounded-2xl p-8 border border-brand-paper/10 hover:border-transparent transition-all duration-300"
                style={{ '--hover-border': program.color } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <h3 className="font-tight font-bold text-2xl text-brand-paper">{program.name}</h3>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-medium text-brand-ink shrink-0"
                    style={{ backgroundColor: program.color }}
                  >
                    {program.countries[0]}
                  </div>
                </div>
                <p className="text-brand-paper/60 text-sm leading-relaxed mb-6">{program.desc}</p>
                <h4 className="text-xs font-semibold text-brand-paper/40 uppercase tracking-wider mb-3">Key Requirements</h4>
                <ul className="space-y-2">
                  {program.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2 text-sm text-brand-paper/60">
                      <ArrowRight size={12} className="shrink-0 mt-0.5" style={{ color: program.color }} aria-hidden="true" />
                      {req}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="/contact" variant="ghost" size="sm" className="border-brand-paper/20 text-brand-paper hover:bg-brand-paper hover:text-brand-ink">
                    Enquire about this program
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-ink mb-14 text-center">How it works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Investment Profile Review', desc: 'We assess your net worth, business background, and goals to identify the optimal program and jurisdiction.' },
              { num: '02', title: 'Program Design', desc: 'Our team designs your application strategy — business plan, investment structure, and documentation roadmap.' },
              { num: '03', title: 'Application & Submission', desc: 'We prepare, review, and submit your complete application, managing all government and third-party correspondence.' },
              { num: '04', title: 'Approval & Settlement', desc: 'From visa issuance to business setup and banking, we support your full relocation and operational launch.' },
            ].map((step) => (
              <div key={step.num} className="rounded-2xl bg-brand-paper border border-brand-ink/8 p-7">
                <p className="font-tight font-bold text-5xl text-brand-ink/10 mb-4">{step.num}</p>
                <h3 className="font-tight font-semibold text-lg text-brand-ink mb-3">{step.title}</h3>
                <p className="text-sm text-brand-ink/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
