'use client';

import { useRef, useState, useEffect, type ReactNode } from 'react';
import { motion, useSpring } from 'framer-motion';
import { clsx } from 'clsx';

interface MagneticCardProps {
  children: ReactNode;
  gradientFrom: string;
  gradientTo: string;
  className?: string;
}

export default function MagneticCard({ children, gradientFrom, gradientTo, className }: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const rotX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotY = useSpring(0, { stiffness: 200, damping: 20 });
  const tz   = useSpring(0, { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width  - 0.5;
    const ny = (e.clientY - rect.top)  / rect.height - 0.5;
    rotX.set(ny * -15);
    rotY.set(nx *  15);
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }

  function handleMouseEnter() {
    setIsHovered(true);
    tz.set(20);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    rotX.set(0);
    rotY.set(0);
    tz.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        reduced
          ? { background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }
          : {
              rotateX: rotX,
              rotateY: rotY,
              translateZ: tz,
              transformPerspective: 1000,
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
            }
      }
      className={clsx('relative overflow-hidden', className)}
    >
      {/* Cursor-following glow */}
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.10), transparent 40%)',
            opacity: isHovered ? 1 : 0,
          }}
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}
