'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImageReveal } from '@/components/primitives/ImageReveal';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '48', label: 'Projects Shipped' },
  { value: '12', label: 'Awards Earned' },
  { value: '6', label: 'Years Independent' },
  { value: '∞', label: 'Late Nights' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-line', {
        yPercent: 110,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.from('.about-stat', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.about-stats', start: 'top 80%' },
      });
      gsap.to('.about-img-wrap', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-visual',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/50">
              (02) — The Studio
            </span>
            <div className="about-visual mt-8 md:sticky md:top-32">
              <ImageReveal
                src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Noctis studio workspace"
                className="about-img-wrap aspect-[3/4] rounded-lg"
                direction="up"
              />
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tightest">
              <span className="block overflow-hidden"><span className="about-line inline-block">We build brands that</span></span>
              <span className="block overflow-hidden"><span className="about-line inline-block italic">refuse to be forgotten</span></span>
              <span className="block overflow-hidden"><span className="about-line inline-block">— visual systems with</span></span>
              <span className="block overflow-hidden"><span className="about-line inline-block">a pulse.</span></span>
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-ink/70 leading-relaxed">
              <p>
                Founded in 2018, Noctis is a small studio with an outsized appetite for craft. We
                partner with founders and creative directors who treat design as strategy, not
                decoration — and we ship work that earns attention without shouting for it.
              </p>
              <p>
                Every engagement starts with a question: what should this brand make people feel?
                From there we shape identity, interface, and motion into one continuous experience
                that holds together on a billboard and a 6-inch screen alike.
              </p>
            </div>

            <div className="about-stats mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-ink/10 pt-10">
              {stats.map((s) => (
                <div key={s.label} className="about-stat">
                  <div className="font-display text-5xl md:text-6xl tracking-tightest">{s.value}</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-ink/50">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
