import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import Pillars from '@/components/sections/Pillars';
import Destinations from '@/components/sections/Destinations';
import PipelineVisualizer from '@/components/sections/PipelineVisualizer';
import StatsRings from '@/components/sections/StatsRings';
import FAQ from '@/components/sections/FAQ';
import CTABlock from '@/components/sections/CTABlock';

const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), {
  ssr: false,
});

export const metadata: Metadata = {
  title: 'Aviva Consultants — Your global future, engineered.',
  description:
    'Education, immigration, and investment migration consultancy based in Winnipeg, Canada. 95% visa success rate, 700+ partner universities, 100+ students guided.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Pillars />
      <Destinations />
      <PipelineVisualizer />
      <StatsRings />
      <Testimonials />
      <FAQ />
      <CTABlock />
    </>
  );
}
