'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
  reverse?: boolean;
};

export function Marquee({ children, speed = 40, className, reverse = false }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.scrollWidth / 2;
    const dir = reverse ? 1 : -1;
    const tween = gsap.to(track, {
      x: dir * distance,
      duration: distance / speed,
      ease: 'none',
      repeat: -1,
    });
    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        tween.timeScale(self.direction === -1 ? -1 : 1);
      },
    });
    return () => {
      tween.kill();
      st.kill();
    };
  }, [speed, reverse]);

  return (
    <div className={`overflow-hidden ${className || ''}`}>
      <div ref={trackRef} className="marquee-track">
        <div className="inline-flex">{children}</div>
        <div className="inline-flex" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
