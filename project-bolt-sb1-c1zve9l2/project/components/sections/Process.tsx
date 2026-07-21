'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: '01',
    title: 'Discovery',
    desc: 'We dig into your audience, market, and ambition until we understand the brand better than the competition does.',
  },
  {
    n: '02',
    title: 'Direction',
    desc: 'A single, sharp creative territory — the north star every visual and interaction decision is measured against.',
  },
  {
    n: '03',
    title: 'Design',
    desc: 'Identity, interface, and motion built in parallel so the system is coherent from day one, not bolted on later.',
  },
  {
    n: '04',
    title: 'Delivery',
    desc: 'Production-ready assets, documented systems, and a handoff that lets your team move without us — if they want to.',
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.from('.process-line', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={ref} className="py-24 md:py-40 bg-ink text-bone">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-bone/50">
              (05) — How We Work
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-6xl tracking-tightest">
              A process <br />
              <span className="italic">without theatre</span>
            </h2>
            <p className="mt-6 text-bone/60 leading-relaxed max-w-sm">
              Four phases, no surprise invoices. You always know what is happening, why, and
              what comes next.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="process-line h-px w-full bg-bone/20 mb-10" />
            <div className="space-y-px">
              {steps.map((s) => (
                <div
                  key={s.n}
                  className="process-step group grid grid-cols-12 gap-4 py-8 md:py-10 border-b border-bone/10 items-start"
                  data-cursor="hover"
                >
                  <span className="col-span-2 font-mono text-sm text-accent">{s.n}</span>
                  <h3 className="col-span-10 md:col-span-4 font-display text-3xl md:text-4xl tracking-tightest">
                    {s.title}
                  </h3>
                  <p className="col-span-12 md:col-span-6 text-bone/70 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
