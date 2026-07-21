'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { Marquee } from '@/components/primitives/Marquee';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.6 });
      tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8, ease: 'expo.out' })
        .from(
          '.hero-word',
          { yPercent: 115, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 },
          '-=0.4'
        )
        .from('.hero-sub', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
        .from('.hero-meta', { opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from(
          '.hero-visual',
          { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.out' },
          '-=1.2'
        );

      // Parallax on scroll
      gsap.to('.hero-visual-img', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-content', {
        yPercent: -12,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={rootRef} className="relative min-h-[100svh] pt-28 md:pt-32 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="hero-eyebrow flex items-center justify-between mb-8 md:mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-ink/60">
            (01) — Independent Studio
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-ink/60 hidden md:block">
            Est. 2018 · Worldwide
          </span>
        </div>

        <h1 className="hero-content font-display text-[14vw] md:text-[11vw] leading-[0.88] tracking-tightest">
          <span className="block overflow-hidden">
            <span className="hero-word inline-block">Designing</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block italic">the unseen</span>
            <span className="hero-word inline-block text-accent">.</span>
          </span>
        </h1>

        <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
          <p className="hero-sub md:col-span-5 text-pretty text-lg md:text-xl text-ink/70 leading-relaxed">
            Noctis is an independent creative studio shaping brand identities, immersive
            websites, and cinematic motion for ambitious companies who refuse to look like
            anyone else.
          </p>

          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-4 hero-cta">
            <a
              href="#work"
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink/80"
              data-cursor="view"
              data-cursor-label="View"
            >
              <span className="h-px w-12 bg-ink/40" />
              Selected Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-between rounded-full border border-ink/20 px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-bone transition-colors"
              data-cursor="link"
            >
              Start a Project
              <ArrowDown className="w-4 h-4 rotate-[-45deg]" />
            </a>
          </div>
        </div>

        <div className="hero-visual relative mt-12 md:mt-20 aspect-[16/9] md:aspect-[21/9] rounded-lg overflow-hidden">
          <img
            src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Noctis studio creative team at work"
            className="hero-visual-img absolute inset-0 w-full h-full object-cover scale-110"
            data-cursor="view"
            data-cursor-label="Reel"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-bone">
            <div className="hero-meta">
              <div className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                Showreel 2026
              </div>
              <div className="font-display text-2xl md:text-4xl mt-1">A Decade in Motion</div>
            </div>
            <div className="hero-meta font-mono text-[10px] uppercase tracking-widest opacity-70 hidden md:block">
              01 / 06
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 border-y border-ink/10 py-4">
        <Marquee speed={30}>
          {['Brand Identity', 'Web Experience', 'Art Direction', 'Motion Design', 'Creative Strategy', '3D & Visual'].map(
            (t) => (
              <span
                key={t}
                className="font-display text-3xl md:text-5xl px-8 inline-flex items-center gap-8"
              >
                {t} <span className="text-accent">✦</span>
              </span>
            )
          )}
        </Marquee>
      </div>
    </section>
  );
}
