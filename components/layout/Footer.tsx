import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const services = [
  { label: 'Study Abroad',          href: '/study-abroad' },
  { label: 'Business & Investment', href: '/business-investment' },
  { label: 'Immigration Services',  href: '/immigration' },
  { label: 'IELTS / PTE Prep',      href: '/study-abroad' },
  { label: 'Scholarship Guidance',  href: '/study-abroad' },
];

const destinations = [
  { label: 'Canada',         href: '/study-abroad/canada' },
  { label: 'United Kingdom', href: '/study-abroad/uk' },
  { label: 'Australia',      href: '/study-abroad/australia' },
  { label: 'Ireland',        href: '/study-abroad/ireland' },
  { label: 'USA',            href: '/study-abroad/usa' },
  { label: 'Germany',        href: '/study-abroad/germany' },
];

const company = [
  { label: 'About Us',      href: '/about' },
  { label: 'Student Stories', href: '/stories' },
  { label: 'Contact',       href: '/contact' },
  { label: 'Book Free Assessment', href: '/contact' },
];

const legal = [
  { label: 'Privacy Policy',    href: '/contact' },
  { label: 'Terms of Service',  href: '/contact' },
  { label: 'Cookie Policy',     href: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-midnight text-brand-paper" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Top: wordmark + tagline */}
        <div className="mb-16 border-b border-brand-paper/10 pb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="font-tight font-bold text-7xl md:text-9xl tracking-tight leading-none text-brand-paper">
                Aviva
                <span className="text-brand-amber">.</span>
              </p>
              <p className="mt-4 text-brand-paper/60 text-lg max-w-md">
                Your global future, engineered. Education · Immigration · Investment consultancy based in Winnipeg, Canada.
              </p>
            </div>
            <div className="flex flex-col gap-3 text-brand-paper/60 text-sm">
              <a href="tel:+14312769950" className="flex items-center gap-2 hover:text-brand-amber transition-colors">
                <Phone size={15} aria-hidden="true" />
                +1 431 276 9950
              </a>
              <a href="mailto:info@avivaconsultants.com" className="flex items-center gap-2 hover:text-brand-amber transition-colors">
                <Mail size={15} aria-hidden="true" />
                info@avivaconsultants.com
              </a>
              <address className="flex items-start gap-2 not-italic">
                <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                401, 100 Innovation Drive<br />Winnipeg, MB R3T 6G2, Canada
              </address>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div>
            <h3 className="text-sm font-semibold text-brand-paper mb-4 uppercase tracking-wider">Services</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.href + s.label}>
                  <Link href={s.href} className="text-brand-paper/50 text-sm hover:text-brand-amber transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-paper mb-4 uppercase tracking-wider">Destinations</h3>
            <ul className="space-y-2.5">
              {destinations.map((d) => (
                <li key={d.href + d.label}>
                  <Link href={d.href} className="text-brand-paper/50 text-sm hover:text-brand-amber transition-colors">
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-paper mb-4 uppercase tracking-wider">Company</h3>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.href + c.label}>
                  <Link href={c.href} className="text-brand-paper/50 text-sm hover:text-brand-amber transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-paper mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2.5">
              {legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-brand-paper/50 text-sm hover:text-brand-amber transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-paper/10 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-brand-paper/40 text-sm">
            © {year} Aviva Consultants Inc. All rights reserved. Founded 2019.
          </p>
          <p className="text-brand-paper/40 text-sm">
            401, 100 Innovation Drive, Winnipeg, MB R3T 6G2 · RCIC-partnered · CICC compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
