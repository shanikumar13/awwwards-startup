'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Marquee } from '@/components/primitives/Marquee';

gsap.registerPlugin(ScrollTrigger);

const quotes = [
  {
    quote:
      'Noctis gave our brand a soul we did not know it was missing. Six months later we closed a round on the strength of that identity alone.',
    author: 'Mara Velez',
    role: 'Founder, Halcyon',
  },
  {
    quote:
      'They are the rare studio that designs like an artist and ships like an engineer. The site converted 2x in the first quarter.',
    author: 'Jonas Brandt',
    role: 'CMO, Meridian',
  },
  {
    quote:
      'Every frame, every kerning pair, every transition — deliberate. Working with them felt like editing a film, not briefing an agency.',
    author: 'Priya Anand',
    role: 'Creative Director, Vanta Labs',
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.quote-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <span className="font-mono text-xs uppercase tracking-widest text-ink/50">
          (06) — Words From Partners
        </span>
        <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tightest max-w-4xl">
          Trusted by people who care about the details
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure
              key={q.author}
              className="quote-card flex flex-col justify-between p-8 md:p-10 rounded-lg border border-ink/10 bg-bone/50"
              data-cursor="hover"
            >
              <blockquote className="font-display text-xl md:text-2xl leading-snug tracking-tight">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-ink text-bone flex items-center justify-center font-mono text-xs">
                  {q.author.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="font-mono text-sm">{q.author}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                    {q.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 border-y border-ink/10 py-6">
          <Marquee speed={25} reverse>
            {['Halcyon', 'Meridian', 'Vanta Labs', 'Ember & Oak', 'Northwind', 'Sable & Co.'].map(
              (c) => (
                <span
                  key={c}
                  className="font-display text-3xl md:text-4xl px-10 inline-flex items-center gap-10 text-ink/40"
                >
                  {c} <span className="text-accent">/</span>
                </span>
              )
            )}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
