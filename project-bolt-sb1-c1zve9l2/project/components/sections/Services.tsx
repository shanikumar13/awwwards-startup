'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    n: '01',
    title: 'Brand Identity',
    desc: 'Naming, logo systems, typography, and visual language engineered to scale across every surface a brand touches.',
    tags: ['Strategy', 'Logo', 'Guidelines'],
  },
  {
    n: '02',
    title: 'Web Experience',
    desc: 'Immersive, performance-obsessed websites built on modern stacks — designed to convert and impossible to forget.',
    tags: ['Next.js', 'WebGL', 'CMS'],
  },
  {
    n: '03',
    title: 'Art Direction',
    desc: 'Photography, illustration, and campaign direction that gives a brand its own unmistakable atmosphere.',
    tags: ['Photography', 'Campaign', 'Editorial'],
  },
  {
    n: '04',
    title: 'Motion Design',
    desc: 'Title sequences, product reveals, and brand films cut with cinematic pacing and tactile detail.',
    tags: ['Animation', '3D', 'Film'],
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="py-24 md:py-40 bg-ink text-bone rounded-t-[2rem] md:rounded-t-[4rem]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-12 md:mb-20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-bone/50">
              (04) — Capabilities
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tightest">
              What we make
            </h2>
          </div>
          <span className="hidden md:block font-mono text-xs uppercase tracking-widest text-bone/40">
            Four disciplines, one studio
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-bone/10">
          {services.map((s) => (
            <div
              key={s.n}
              className="service-card group bg-ink p-8 md:p-12 transition-colors duration-500 hover:bg-accent cursor-default"
              data-cursor="hover"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-bone/40 group-hover:text-bone/70 transition-colors">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-10 font-display text-4xl md:text-5xl tracking-tightest">
                {s.title}
              </h3>
              <p className="mt-5 text-bone/70 group-hover:text-bone/90 max-w-md leading-relaxed transition-colors">
                {s.desc}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-bone/20 text-bone/70 group-hover:border-bone/40 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
