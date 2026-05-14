'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, type MotionValue } from 'framer-motion';
import Button from '@/components/ui/Button';
import WorldMap from '@/components/illustrations/WorldMap';
import MorphingWord from '@/components/ui/MorphingWord';
import { ChevronDown } from 'lucide-react';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

export default function Hero() {
  const heroRef   = useRef<HTMLElement>(null);
  const reduced   = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const titleY       = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -200]);
  const titleScale   = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.7]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.6, 1], reduced ? [1, 1, 1] : [1, 0.6, 0]);
  const titleBlurVal = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 6]);
  const illoY        = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 300]);
  const illoRotate   = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -25]);
  const illoScale    = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.15]);

  // Mouse parallax springs
  const mouseX = useSpring(0, { stiffness: 120, damping: 18 });
  const mouseY = useSpring(0, { stiffness: 120, damping: 18 });
  const illoX  = useTransform(mouseX, (v) => reduced ? 0 : v * 12);
  const illoYm = useTransform(mouseY, (v) => reduced ? 0 : v * 12);
  const illoRX = useTransform(mouseY, (v) => reduced ? 0 : v * -6);
  const illoRY = useTransform(mouseX, (v) => reduced ? 0 : v * 6);
  const titleXm = useTransform(mouseX, (v) => reduced ? 0 : v * 4);
  const titleYm = useTransform(mouseY, (v) => reduced ? 0 : v * 4);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduced) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top)  / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-paper pt-24 pb-12"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero"
    >
      {/* Background grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text column */}
          <motion.div
            style={{
              y: titleY,
              scale: titleScale,
              opacity: titleOpacity,
              x: titleXm,
              translateY: titleYm,
            }}
            className="relative z-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-ink/60 mb-8 border border-brand-ink/10 rounded-full px-4 py-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-amber inline-block" aria-hidden="true" />
              Education · Immigration · Investment
            </motion.p>

            <BlurredTitle blurVal={titleBlurVal} />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 text-xl text-brand-ink/60 max-w-lg leading-relaxed"
            >
              Aviva Consultants guides students, professionals, and entrepreneurs to their global future — through expert admissions, immigration, and investment migration services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button href="/contact" variant="primary" size="lg">
                Book Free Assessment
              </Button>
              <Button href="/study-abroad" variant="ghost" size="lg">
                Explore Destinations
              </Button>
            </motion.div>

            {/* Stats mini */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-12 flex flex-wrap gap-8"
            >
              {[
                { n: '100+', label: 'Students guided' },
                { n: '95%',  label: 'Visa success rate' },
                { n: '700+', label: 'Partner universities' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-tight font-bold text-3xl text-brand-ink">{s.n}</p>
                  <p className="text-sm text-brand-ink/50">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Illustration column */}
          <motion.div
            style={{
              y: illoY,
              rotate: illoRotate,
              scale: illoScale,
              x: illoX,
              translateY: illoYm,
              rotateX: illoRX,
              rotateY: illoRY,
              perspective: 1000,
            }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg xl:max-w-xl"
            >
              <WorldMap className="w-full aspect-[9/5] rounded-2xl overflow-hidden" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs text-brand-ink/40 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-brand-ink/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function BlurredTitle({ blurVal }: { blurVal: MotionValue<number> }) {
  const filterVal = useTransform(blurVal, (v: number) => `blur(${v}px)`);

  return (
    <h1 className="font-tight font-extrabold leading-[0.9] tracking-tight text-brand-ink" aria-label="Your global future, engineered.">
      <motion.span
        className="block text-[clamp(3.5rem,8vw,8rem)]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Your global
      </motion.span>
      <motion.span
        className="block text-[clamp(3.5rem,8vw,8rem)] italic"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: filterVal }}
      >
        <MorphingWord
          words={['future,', 'career,', 'journey,', 'legacy,']}
          className="italic"
        />
      </motion.span>
      <motion.span
        className="block text-[clamp(3.5rem,8vw,8rem)]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.44, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        engineered.
      </motion.span>
    </h1>
  );
}
