import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Aviva Consultants was founded in 2019 in Winnipeg, Canada. Learn about our mission, values, team, and the 4-D process that has guided 100+ students globally.',
};

const values = [
  { title: 'Transparency',  desc: 'We tell you what is achievable with your profile — honestly. No false promises, no inflated success odds.' },
  { title: 'Expertise',     desc: 'Every consultant on our team has personally navigated the immigration system or studied abroad. We speak from experience.' },
  { title: 'Personalization', desc: 'Cookie-cutter advice doesn\'t work for life-changing decisions. Every client gets a strategy built for them alone.' },
  { title: 'Accountability', desc: 'We own every step of the process. If something goes wrong, we fix it. Your outcome is our responsibility.' },
];

const teamMembers = [
  { name: 'Aviva Leadership Team', role: 'Founders & Senior Consultants', bio: 'Combined 15+ years of experience in Canadian immigration, international education, and investment migration across 12+ countries. Our team includes former international students, RCIC-partnered consultants, and business development professionals.' },
  { name: 'Immigration Division', role: 'RCIC-Partnered Specialists', bio: 'Our immigration team works under RCIC supervision for all regulated advice, ensuring full CICC compliance. Specializations include Express Entry, family sponsorship, work permits, and provincial nominees.' },
  { name: 'Education Division', role: 'Admissions & Language Prep', bio: 'Certified IELTS and PTE trainers, former university admissions advisors, and SOP specialists who have guided students to Oxford, Toronto, Melbourne, and 700+ other institutions worldwide.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-paper pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-4">About Aviva</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-8">
            Built on trust.<br />
            <span className="text-brand-amber italic">Driven by results.</span>
          </h1>
          <p className="text-xl text-brand-ink/60 max-w-2xl leading-relaxed">
            Aviva Consultants was founded in 2019 in Winnipeg, Canada, with a single mission: to be the consultancy we wished existed when we first navigated the complexities of international education and immigration ourselves.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-brand-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-tight font-bold text-4xl text-brand-ink mb-6">Our Mission</h2>
            <p className="text-xl text-brand-ink/80 leading-relaxed mb-6">
              To engineer pathways to global opportunities for students, professionals, and entrepreneurs — through expert guidance, radical transparency, and relentless advocacy for our clients&apos; success.
            </p>
            <p className="text-brand-ink/70 leading-relaxed">
              Since 2019, we have guided 100+ students to top universities across 8 countries, achieved a 95% visa approval rate, and built a network spanning 700+ partner institutions globally. Based in Winnipeg, Manitoba, we serve clients from across Canada and internationally.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-ink mb-14">What we stand for</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-brand-ink/8 p-7">
                <p className="font-tight font-bold text-5xl text-brand-ink/10 mb-4">0{i + 1}</p>
                <h3 className="font-tight font-bold text-xl text-brand-ink mb-3">{v.title}</h3>
                <p className="text-sm text-brand-ink/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-brand-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-paper mb-14">The people behind Aviva</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="rounded-2xl bg-brand-paper/5 border border-brand-paper/10 p-8">
                <div className="w-14 h-14 rounded-full bg-brand-amber flex items-center justify-center font-bold text-2xl text-brand-ink mb-5">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-tight font-bold text-xl text-brand-paper mb-1">{member.name}</h3>
                <p className="text-brand-amber text-sm font-medium mb-4">{member.role}</p>
                <p className="text-brand-paper/50 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-D Process */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-tight font-bold text-4xl text-brand-ink mb-4">The 4-D Process</h2>
          <p className="text-brand-ink/60 mb-14 max-w-xl">Our proven methodology that has guided every client from first enquiry to final destination.</p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { d: 'Discover', n: '01', color: 'bg-brand-teal',   desc: 'Deep-dive assessment of your goals, background, and best-fit pathways.' },
              { d: 'Design',   n: '02', color: 'bg-brand-rose',   desc: 'Bespoke strategy: universities, scholarships, timeline, visa pathway.' },
              { d: 'Deploy',   n: '03', color: 'bg-brand-violet', desc: 'Full application management — we handle the heavy lifting.' },
              { d: 'Deliver',  n: '04', color: 'bg-brand-gold',   desc: 'From approval to settlement — we stay with you until you\'re home.' },
            ].map((step) => (
              <div key={step.d} className={`${step.color} rounded-2xl p-8`}>
                <p className="font-tight font-bold text-5xl text-brand-ink/20 mb-4">{step.n}</p>
                <h3 className="font-tight font-bold text-2xl text-brand-ink mb-3">{step.d}</h3>
                <p className="text-sm text-brand-ink/70 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="py-16 bg-brand-paper border-t border-brand-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h2 className="font-tight font-bold text-3xl text-brand-ink mb-4">Visit us in Winnipeg</h2>
              <address className="not-italic text-brand-ink/60 leading-relaxed">
                401, 100 Innovation Drive<br />
                Winnipeg, MB R3T 6G2<br />
                Canada<br />
                <a href="tel:+14312769950" className="hover:text-brand-ink transition-colors">+1 431 276 9950</a><br />
                <a href="mailto:info@avivaconsultants.com" className="hover:text-brand-ink transition-colors">info@avivaconsultants.com</a>
              </address>
            </div>
            <Button href="/contact" variant="primary" size="lg">Book a Meeting</Button>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
