'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';

const steps = [
  {
    num:   '01',
    title: 'Discover',
    body:  'We start with a deep-dive consultation to understand your academic background, career goals, financial situation, and target destinations. No generic advice — only a profile tailored to you.',
    color: 'bg-brand-teal',
    text:  'text-brand-ink',
    icon:  DiscoverIcon,
  },
  {
    num:   '02',
    title: 'Design',
    body:  'Our team crafts a bespoke roadmap: university shortlist, test prep timeline, scholarship strategy, and visa pathway. Every decision is data-backed and aligned with your goals.',
    color: 'bg-brand-rose',
    text:  'text-brand-ink',
    icon:  DesignIcon,
  },
  {
    num:   '03',
    title: 'Deploy',
    body:  'We handle the heavy lifting — SOP writing, application submission, document authentication, interview coaching, and visa application filing. You focus on your future, we manage the process.',
    color: 'bg-brand-violet',
    text:  'text-brand-ink',
    icon:  DeployIcon,
  },
  {
    num:   '04',
    title: 'Deliver',
    body:  'From offer letters to pre-departure briefings, airport pickup coordination, and post-arrival settlement support, we stay by your side until you\'re fully settled and thriving.',
    color: 'bg-brand-gold',
    text:  'text-brand-ink',
    icon:  DeliverIcon,
  },
];

function DiscoverIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
      <circle cx="28" cy="28" r="18" stroke="#0D1321" strokeWidth="3" fill="none" />
      <line x1="42" y1="42" x2="56" y2="56" stroke="#0D1321" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="28" r="8" fill="#0D1321" opacity="0.3" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="8" stroke="#0D1321" strokeWidth="3" fill="none" />
      <line x1="8" y1="24" x2="56" y2="24" stroke="#0D1321" strokeWidth="2" />
      <line x1="24" y1="8" x2="24" y2="56" stroke="#0D1321" strokeWidth="2" />
      <rect x="32" y="32" width="16" height="16" rx="3" fill="#0D1321" opacity="0.4" />
    </svg>
  );
}

function DeployIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
      <path d="M32 8 L56 56 L32 44 L8 56 Z" stroke="#0D1321" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <line x1="32" y1="8" x2="32" y2="44" stroke="#0D1321" strokeWidth="3" />
    </svg>
  );
}

function DeliverIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="#0D1321" strokeWidth="3" fill="none" />
      <path d="M20 32 L28 40 L44 24" stroke="#0D1321" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProcessHorizontal() {
  const outerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const translateX = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  return (
    <section
      ref={outerRef}
      className="relative h-[400vh] bg-brand-paper"
      aria-labelledby="process-heading"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            ref={titleRef}
            variants={staggerContainer}
            initial="hidden"
            animate={titleInView ? 'visible' : 'hidden'}
            className="mb-10"
          >
            <motion.p variants={fadeUp} className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">
              How we work
            </motion.p>
            <motion.h2
              variants={fadeUp}
              id="process-heading"
              className="font-tight font-extrabold text-4xl md:text-5xl tracking-tight text-brand-ink"
            >
              The 4-D Process
            </motion.h2>
          </motion.div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            ref={innerRef}
            style={{ x: translateX }}
            className="flex gap-6 w-max pl-4 sm:pl-8 lg:pl-16 pr-16"
          >
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className={`${step.color} ${step.text} rounded-3xl p-10 w-[80vw] max-w-sm shrink-0 flex flex-col justify-between min-h-[320px]`}
                >
                  <div>
                    <p className="font-tight font-bold text-7xl opacity-20 leading-none mb-6">{step.num}</p>
                    <h3 className="font-tight font-bold text-3xl mb-4">{step.title}</h3>
                    <p className="text-sm opacity-70 leading-relaxed">{step.body}</p>
                  </div>
                  <div className="mt-8 opacity-70">
                    <Icon />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
