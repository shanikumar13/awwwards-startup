'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function Loader({ onComplete }: { onComplete?: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });
      tl.to(counter, {
        v: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${counter.v / 100})`;
          }
        },
      })
        .to('.loader-word', {
          yPercent: -110,
          duration: 0.6,
          ease: 'expo.in',
          stagger: 0.05,
        }, '+=0.2')
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
        }, '-=0.2');
    }, rootRef);

    return () => ctx.revert();
  }, [done, onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[10002] bg-ink text-bone flex flex-col justify-between p-6 md:p-10"
      style={{ transformOrigin: 'top' }}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-70">
        <span className="loader-word">Noctis</span>
        <span className="loader-word">© 2026</span>
      </div>

      <div className="overflow-hidden">
        <h1 className="loader-word font-display text-[14vw] md:text-[10vw] leading-none text-bone">
          Studio
        </h1>
      </div>

      <div className="flex items-end justify-between">
        <div className="overflow-hidden">
          <span
            ref={counterRef}
            className="loader-word font-mono text-5xl md:text-7xl tabular-nums"
          >
            000
          </span>
        </div>
        <div className="loader-word w-40 h-px bg-bone/20 overflow-hidden">
          <div
            ref={barRef}
            className="h-full bg-accent origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
