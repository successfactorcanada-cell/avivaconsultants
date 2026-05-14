import type { Metadata } from 'next';
import { testimonials } from '@/lib/testimonials';
import Button from '@/components/ui/Button';
import CTABlock from '@/components/sections/CTABlock';
import { Quote } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Stories',
  description:
    'Real stories from Aviva Consultants clients — students, professionals, and entrepreneurs who achieved their global goals with our guidance.',
};

const serviceLabels: Record<string, string> = {
  'study-abroad': 'Study Abroad',
  immigration:    'Immigration',
  business:       'Business Migration',
};

const serviceColors: Record<string, string> = {
  'study-abroad': 'bg-brand-teal text-brand-ink',
  immigration:    'bg-brand-violet text-brand-paper',
  business:       'bg-brand-rose text-brand-paper',
};

export default function StoriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-paper pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-4">Student Stories</p>
          <h1 className="font-tight font-extrabold text-6xl md:text-8xl tracking-tight text-brand-ink leading-[0.9] mb-8">
            Real people.<br />
            <span className="text-brand-amber italic">Real results.</span>
          </h1>
          <p className="text-xl text-brand-ink/60 max-w-xl leading-relaxed">
            From Winnipeg to Oxford, from Dhaka to Toronto — these are the stories of people who trusted Aviva with their most important decision.
          </p>
        </div>
      </section>

      {/* Stories grid */}
      <section className="py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <article
                key={t.id}
                className={`rounded-2xl p-8 flex flex-col gap-6 ${
                  i % 5 === 0 ? 'bg-brand-teal lg:col-span-2' :
                  i % 5 === 3 ? 'bg-brand-midnight text-brand-paper' :
                  'bg-brand-paper border border-brand-ink/8'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Quote
                    size={28}
                    className={i % 5 === 3 ? 'text-brand-teal' : 'text-brand-ink/20'}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${serviceColors[t.service]}`}
                  >
                    {serviceLabels[t.service]}
                  </span>
                </div>
                <blockquote>
                  <p className={`text-base leading-relaxed ${i % 5 === 3 ? 'text-brand-paper/80' : 'text-brand-ink/80'}`}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <footer className="flex items-center gap-3 mt-auto">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                      i % 5 === 3 ? 'bg-brand-paper/10 text-brand-paper' : 'bg-brand-ink/10 text-brand-ink'
                    }`}
                    aria-hidden="true"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <cite className={`font-semibold not-italic ${i % 5 === 3 ? 'text-brand-paper' : 'text-brand-ink'}`}>
                      {t.name}
                    </cite>
                    <p className={`text-sm ${i % 5 === 3 ? 'text-brand-paper/50' : 'text-brand-ink/50'}`}>
                      {t.emoji} {t.university}
                    </p>
                    <p className={`text-xs ${i % 5 === 3 ? 'text-brand-paper/40' : 'text-brand-ink/40'}`}>
                      {t.program} · {t.year}
                    </p>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Proof note */}
      <section className="py-16 bg-brand-paper border-t border-brand-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-ink/50 text-lg max-w-2xl mx-auto mb-8">
            Want to add your story? We&apos;d love to hear how your Aviva journey went. Reach out to us at{' '}
            <a href="mailto:info@avivaconsultants.com" className="text-brand-ink hover:text-brand-amber transition-colors underline">
              info@avivaconsultants.com
            </a>
          </p>
          <Button href="/contact" variant="primary" size="lg">Start Your Story →</Button>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
