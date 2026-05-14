'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Check, Clock, ChevronDown } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/motion';

interface Stage {
  id: string;
  num: string;
  title: string;
  body: string;
  requirements: string[];
  timeline: string;
  successRate: number;
  color: string;
}

const stages: Stage[] = [
  {
    id: 'assess',
    num: '01',
    title: 'Assessment',
    body: 'We evaluate your academic background, goals, financials, and target destinations to map your optimal pathway.',
    requirements: ['Initial consultation (45 min)', 'Academic transcripts review', 'Language test score check', 'Goals & budget alignment'],
    timeline: '1–2 weeks',
    successRate: 100,
    color: '#F5A623',
  },
  {
    id: 'docs',
    num: '02',
    title: 'Documentation',
    body: 'SOP writing, document authentication, reference letters, and complete application package preparation.',
    requirements: ['SOP & personal statement', 'Official transcripts + notarization', 'Reference letters (2–3)', 'Financial proof documents'],
    timeline: '2–4 weeks',
    successRate: 98,
    color: '#2EC4B6',
  },
  {
    id: 'apply',
    num: '03',
    title: 'Application',
    body: 'We submit your university applications, track responses, manage deferrals, and handle scholarship filings.',
    requirements: ['University applications submitted', 'Scholarship forms filed', 'Interview prep (if required)', 'Offer letter received'],
    timeline: '4–12 weeks',
    successRate: 96,
    color: '#7B5EA7',
  },
  {
    id: 'visa',
    num: '04',
    title: 'Visa',
    body: 'Complete visa application support — biometrics booking, document checklist, mock interview, and submission.',
    requirements: ['Study permit / visa application', 'Biometrics appointment', 'Medical examination (if req.)', 'Visa decision received'],
    timeline: '4–12 weeks',
    successRate: 95,
    color: '#E05C6F',
  },
  {
    id: 'arrive',
    num: '05',
    title: 'Arrival',
    body: 'Pre-departure briefing, airport pickup coordination, accommodation setup, and post-arrival settlement support.',
    requirements: ['Pre-departure orientation', 'Airport pickup arranged', 'SIM card & bank account setup', 'University registration'],
    timeline: '1–2 weeks',
    successRate: 100,
    color: '#FFCA28',
  },
];

const NODE_SPACING = 180;
const PIPELINE_Y   = 80;

function usePrefersReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setR(mq.matches);
    const h = (e: MediaQueryListEvent) => setR(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return r;
}

export default function PipelineVisualizer() {
  const ref       = useRef<HTMLElement>(null);
  const titleRef  = useRef<HTMLDivElement>(null);
  const inView    = useInView(ref,      { once: true, margin: '-20% 0px' });
  const titleView = useInView(titleRef, { once: true, margin: '-10% 0px' });
  const reduced   = usePrefersReducedMotion();
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const totalWidth = stages.length * NODE_SPACING;

  return (
    <section ref={ref} className="py-24 bg-brand-paper overflow-hidden" aria-labelledby="pipeline-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          ref={titleRef}
          variants={staggerContainer}
          initial="hidden"
          animate={titleView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <motion.p variants={fadeUp} className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">
            How we work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            id="pipeline-heading"
            className="font-tight font-extrabold text-5xl md:text-6xl tracking-tight text-brand-ink"
          >
            Your journey,<br />every step mapped.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-brand-ink/60 max-w-xl">
            Hover any stage to see exactly what we handle — documents, timelines, and what to expect at each step.
          </motion.p>
        </motion.div>

        {/* Pipeline SVG */}
        <div className="relative w-full overflow-x-auto pb-4">
          <div style={{ minWidth: totalWidth + 40 }}>
            <svg
              viewBox={`0 0 ${totalWidth + 40} ${PIPELINE_Y + 20}`}
              height={PIPELINE_Y + 20}
              width="100%"
              className="overflow-visible"
              aria-hidden="true"
            >
              {/* Connector line background */}
              <rect
                x={NODE_SPACING / 2}
                y={PIPELINE_Y - 1}
                width={totalWidth - NODE_SPACING}
                height={2}
                fill="#0D1321"
                opacity={0.08}
                rx={1}
              />
              {/* Animated connector fill */}
              <motion.rect
                x={NODE_SPACING / 2}
                y={PIPELINE_Y - 1}
                width={totalWidth - NODE_SPACING}
                height={2}
                rx={1}
                style={{ fill: 'url(#pipelineGrad)', transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Progress ball */}
              {!reduced && inView && (
                <motion.circle
                  cy={PIPELINE_Y}
                  r={7}
                  fill="#F5A623"
                  initial={{ cx: NODE_SPACING / 2 }}
                  animate={{ cx: totalWidth - NODE_SPACING / 2 }}
                  transition={{ duration: 2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <defs>
                <linearGradient id="pipelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  {stages.map((s, i) => (
                    <stop
                      key={s.id}
                      offset={`${(i / (stages.length - 1)) * 100}%`}
                      stopColor={s.color}
                    />
                  ))}
                </linearGradient>
              </defs>
            </svg>

            {/* Node row */}
            <div className="flex" style={{ marginTop: -(PIPELINE_Y + 20) }}>
              {stages.map((stage, i) => (
                <div
                  key={stage.id}
                  className="flex flex-col items-center"
                  style={{ width: NODE_SPACING, paddingTop: PIPELINE_Y - 32 }}
                >
                  <motion.button
                    onMouseEnter={() => setActiveStage(stage.id)}
                    onMouseLeave={() => setActiveStage(null)}
                    onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                    initial={reduced ? {} : { scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      boxShadow: activeStage === stage.id
                        ? `0 0 0 4px ${stage.color}40, 0 0 24px ${stage.color}60`
                        : '0 0 0 2px rgba(13,19,33,0.08)',
                    }}
                    className="w-16 h-16 rounded-full flex items-center justify-center font-tight font-bold text-lg text-white transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2"
                    aria-expanded={activeStage === stage.id}
                    aria-label={`${stage.title} stage — ${stage.timeline}`}
                  >
                    <span
                      className="w-16 h-16 rounded-full flex items-center justify-center font-tight font-bold text-lg"
                      style={{ backgroundColor: stage.color, color: '#0D1321' }}
                    >
                      {stage.num}
                    </span>
                  </motion.button>

                  {/* Success badge */}
                  <motion.div
                    initial={reduced ? {} : { opacity: 0, y: 8 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.5 + i * 0.12 }}
                    className="mt-2 text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${stage.color}20`, color: stage.color }}
                  >
                    {stage.successRate}%
                  </motion.div>

                  {/* Stage title */}
                  <motion.p
                    initial={reduced ? {} : { opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.12 }}
                    className="mt-1 text-sm font-semibold text-brand-ink text-center"
                  >
                    {stage.title}
                  </motion.p>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: activeStage === stage.id ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-1"
                  >
                    <ChevronDown size={14} className="text-brand-ink/30" aria-hidden="true" />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expanded detail panel */}
        <AnimatePresence>
          {activeStage && (() => {
            const stage = stages.find((s) => s.id === activeStage)!;
            return (
              <motion.div
                key={activeStage}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden mt-6"
              >
                <div
                  className="rounded-2xl p-8 border"
                  style={{
                    backgroundColor: `${stage.color}10`,
                    borderColor: `${stage.color}30`,
                  }}
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                          style={{ backgroundColor: stage.color, color: '#0D1321' }}
                        >
                          {stage.num}
                        </span>
                        <h3 className="font-tight font-bold text-2xl text-brand-ink">{stage.title}</h3>
                        <span
                          className="ml-auto text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"
                          style={{ backgroundColor: `${stage.color}20`, color: stage.color }}
                        >
                          <Clock size={11} aria-hidden="true" /> {stage.timeline}
                        </span>
                      </div>
                      <p className="text-brand-ink/70 leading-relaxed">{stage.body}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-brand-ink/40 uppercase tracking-wider mb-3">
                        What we handle
                      </p>
                      <ul className="space-y-2">
                        {stage.requirements.map((req) => (
                          <li key={req} className="flex items-center gap-2 text-sm text-brand-ink/80">
                            <Check size={14} style={{ color: stage.color }} className="shrink-0" aria-hidden="true" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
}
