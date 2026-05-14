'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useSpring, useTransform, AnimatePresence } from 'framer-motion';

interface CityPin {
  slug: string;
  name: string;
  tagline: string;
  x: number;
  y: number;
  color: string;
}

const W = 900;
const H = 500;

function project(lon: number, lat: number): [number, number] {
  const x = ((lon + 180) / 360) * W;
  const y = ((90 - lat) / 180) * H;
  return [Math.round(x), Math.round(y)];
}

const WINNIPEG = project(-97.1, 49.9);

const cities: CityPin[] = [
  { slug: 'canada',    name: 'Canada',         tagline: 'PGWP & Express Entry', ...coordsObj(project(-75, 56)),   color: '#E05C6F' },
  { slug: 'uk',        name: 'United Kingdom',  tagline: 'Graduate Route visa',  ...coordsObj(project(-1, 52)),    color: '#2EC4B6' },
  { slug: 'australia', name: 'Australia',       tagline: 'Subclass 485 work',    ...coordsObj(project(134, -25)),  color: '#FFCA28' },
  { slug: 'ireland',   name: 'Ireland',         tagline: 'Stay-back & EU access',...coordsObj(project(-8, 53)),    color: '#7B5EA7' },
  { slug: 'usa',       name: 'United States',   tagline: 'OPT & STEM extension', ...coordsObj(project(-98, 38)),   color: '#7B5EA7' },
  { slug: 'germany',   name: 'Germany',         tagline: '18-month job seeker',  ...coordsObj(project(10, 51)),    color: '#E05C6F' },
  { slug: 'malaysia',  name: 'Malaysia',        tagline: 'Twin-campus degrees',  ...coordsObj(project(109, 4)),    color: '#2EC4B6' },
  { slug: 'turkey',    name: 'Turkey',          tagline: 'CBI & student visa',   ...coordsObj(project(35, 39)),    color: '#F5A623' },
];

function coordsObj([x, y]: [number, number]) { return { x, y }; }

function arc(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - 80;
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
}

/* Simplified continent outlines */
const CONTINENTS = [
  /* North America */
  'M160,60 L230,55 L280,80 L300,120 L290,160 L260,180 L230,200 L200,220 L180,260 L160,300 L140,280 L120,240 L100,200 L90,160 L100,120 L130,90 Z',
  /* South America */
  'M200,290 L240,280 L260,300 L270,340 L260,390 L240,430 L210,460 L190,440 L175,400 L170,360 L180,320 Z',
  /* Europe */
  'M390,60 L440,55 L470,70 L480,100 L460,120 L440,130 L410,125 L390,110 L380,85 Z',
  /* Africa */
  'M400,150 L450,145 L480,165 L490,210 L485,270 L470,320 L450,360 L420,380 L395,360 L380,320 L375,270 L380,210 L390,175 Z',
  /* Asia */
  'M490,55 L600,50 L700,60 L760,80 L780,110 L750,140 L700,155 L650,150 L600,145 L550,155 L510,145 L490,120 L480,90 Z',
  /* Oceania */
  'M680,320 L740,310 L780,330 L790,360 L770,385 L730,390 L695,375 L675,350 Z',
];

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

export default function WorldMap({ className = '' }: { className?: string }) {
  const reduced   = usePrefersReducedMotion();
  const mapRef    = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const mouseX = useSpring(0, { stiffness: 80, damping: 18 });
  const mouseY = useSpring(0, { stiffness: 80, damping: 18 });
  const mapX   = useTransform(mouseX, (v) => reduced ? 0 : v * 8);
  const mapY   = useTransform(mouseY, (v) => reduced ? 0 : v * 6);

  function handleMouseMove(e: React.MouseEvent<SVGSVGElement>) {
    if (reduced || !mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5);
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5);
  }
  function handleMouseLeave() { mouseX.set(0); mouseY.set(0); }

  const hoveredCity = cities.find((c) => c.slug === hovered);

  return (
    <div className={`relative ${className}`} aria-label="Interactive world map showing study destinations">
      <motion.svg
        ref={mapRef}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: mapX, y: mapY }}
        className="w-full h-full"
        role="img"
        aria-label="World map with 8 study destinations"
      >
        {/* Ocean background */}
        <rect width={W} height={H} fill="#0E1E3D" rx="16" opacity="0.5" />

        {/* Grid lines */}
        {[100,200,300,400].map((y) => (
          <line key={y} x1="0" y1={y} x2={W} y2={y} stroke="#2EC4B6" strokeWidth="0.4" opacity="0.12" />
        ))}
        {[150,300,450,600,750].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2={H} stroke="#2EC4B6" strokeWidth="0.4" opacity="0.12" />
        ))}

        {/* Continents */}
        {CONTINENTS.map((d, i) => (
          <path key={i} d={d} fill="#1a3a6e" stroke="#2EC4B6" strokeWidth="0.8" opacity="0.6" />
        ))}

        {/* Flight paths */}
        {cities.map((city, i) => (
          <motion.path
            key={city.slug}
            d={arc(WINNIPEG[0], WINNIPEG[1], city.x, city.y)}
            stroke={city.color}
            strokeWidth="1.5"
            strokeDasharray="5 4"
            fill="none"
            opacity="0.55"
            initial={reduced ? { pathLength: 1, opacity: 0.55 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 1.4, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* Winnipeg origin */}
        <circle cx={WINNIPEG[0]} cy={WINNIPEG[1]} r="6" fill="#F5A623" />
        <circle cx={WINNIPEG[0]} cy={WINNIPEG[1]} r="3" fill="#0D1321" />
        {!reduced && (
          <motion.circle
            cx={WINNIPEG[0]} cy={WINNIPEG[1]} r="6"
            stroke="#F5A623" strokeWidth="2" fill="none"
            animate={{ r: [6, 16, 6], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Destination city markers */}
        {cities.map((city, i) => (
          <Link key={city.slug} href={`/study-abroad/${city.slug}`} aria-label={`Study in ${city.name}`}>
            <g
              onMouseEnter={() => setHovered(city.slug)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Pulse ring */}
              {!reduced && (
                <motion.circle
                  cx={city.x} cy={city.y} r="8"
                  stroke={city.color} strokeWidth="2" fill="none"
                  animate={{ r: [8, 20, 8], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.2, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              {/* Outer circle */}
              <motion.circle
                cx={city.x} cy={city.y} r="7"
                fill={city.color}
                initial={reduced ? { scale: 1 } : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner dot */}
              <circle cx={city.x} cy={city.y} r="3" fill="#0D1321" />
            </g>
          </Link>
        ))}
      </motion.svg>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredCity && (
          <motion.div
            key={hoveredCity.slug}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute z-20 rounded-xl bg-brand-midnight/95 backdrop-blur-sm border border-brand-teal/20 px-4 py-3 shadow-xl"
            style={{
              left: `${(hoveredCity.x / W) * 100}%`,
              top:  `${(hoveredCity.y / H) * 100}%`,
              transform: 'translate(-50%, -140%)',
            }}
          >
            <p className="font-tight font-bold text-sm text-brand-paper whitespace-nowrap">
              {hoveredCity.name}
            </p>
            <p className="text-xs text-brand-paper/60 whitespace-nowrap mt-0.5">{hoveredCity.tagline}</p>
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0"
              style={{ borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '6px solid rgba(14,30,61,0.95)' }}
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs text-brand-paper/40">
        <span className="w-2 h-2 rounded-full bg-brand-amber inline-block" aria-hidden="true" />
        Winnipeg HQ
      </div>
    </div>
  );
}
