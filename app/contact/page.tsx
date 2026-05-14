import type { Metadata } from 'next';
import ContactForm from './ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Book your free assessment with Aviva Consultants. Reach our Winnipeg office by phone, email, or the contact form.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-paper pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-4">Contact</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-8">
            Let&apos;s talk about<br />
            <span className="text-brand-amber italic">your future.</span>
          </h1>
          <p className="text-xl text-brand-ink/60 max-w-lg leading-relaxed">
            Book a free 45-minute assessment. No pressure, no obligation — just a clear picture of your best options.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form — takes 3 columns */}
            <div className="lg:col-span-3">
              <h2 className="font-tight font-bold text-3xl text-brand-ink mb-8">Book Your Free Assessment</h2>
              <ContactForm />
            </div>

            {/* Contact info — takes 2 columns */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h3 className="font-tight font-bold text-xl text-brand-ink mb-5">Get in touch</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+14312769950"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-amber flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone size={16} className="text-brand-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-ink text-sm">Phone</p>
                      <p className="text-brand-ink/60 text-sm">+1 431 276 9950</p>
                    </div>
                  </a>
                  <a
                    href="mailto:info@avivaconsultants.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Mail size={16} className="text-brand-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-ink text-sm">Email</p>
                      <p className="text-brand-ink/60 text-sm">info@avivaconsultants.com</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-violet flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-brand-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-ink text-sm">Office</p>
                      <address className="not-italic text-brand-ink/60 text-sm leading-relaxed">
                        401, 100 Innovation Drive<br />
                        Winnipeg, MB R3T 6G2<br />
                        Canada
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-brand-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-ink text-sm">Office Hours</p>
                      <p className="text-brand-ink/60 text-sm">Mon–Fri: 9:00 AM – 6:00 PM CT</p>
                      <p className="text-brand-ink/60 text-sm">Sat: 10:00 AM – 2:00 PM CT</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What to expect */}
              <div className="rounded-2xl bg-brand-ink p-8">
                <h3 className="font-tight font-bold text-lg text-brand-paper mb-5">What to expect</h3>
                <ul className="space-y-3 text-sm text-brand-paper/70">
                  {[
                    'A 45-minute, 1-on-1 consultation',
                    'Honest assessment of your profile',
                    'University / program shortlist',
                    'Visa pathway overview',
                    'Realistic timeline and cost estimate',
                    'No obligation to proceed',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-amber shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
