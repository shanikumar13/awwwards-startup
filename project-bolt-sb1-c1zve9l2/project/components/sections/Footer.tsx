'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Magnetic } from '@/components/primitives/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const socials = ['Instagram', 'Behance', 'Dribbble', 'LinkedIn', 'X / Twitter'];

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-word', {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="bg-ink text-bone pt-16 pb-8">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-bone/10 pt-10">
          <span className="font-mono text-xs uppercase tracking-widest text-bone/40">
            Noctis Studio
          </span>
          <Magnetic as="a" href="#hero" strength={0.4}>
            <span
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-bone/70"
              data-cursor="link"
            >
              Back to top <ArrowUp className="w-4 h-4" />
            </span>
          </Magnetic>
        </div>

        <h2 className="mt-16 font-display text-[18vw] md:text-[14vw] leading-[0.85] tracking-tightest overflow-hidden">
          <span className="block overflow-hidden">
            <span className="footer-word inline-block">Noctis</span>
            <span className="footer-word inline-block text-accent">.</span>
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-bone/10 pt-10">
          <div className="md:col-span-4">
            <p className="text-bone/60 leading-relaxed max-w-xs">
              An independent creative studio designing the unseen for ambitious brands
              worldwide.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-4">
              Connect
            </div>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="link-underline font-mono text-sm text-bone/80"
                    data-cursor="link"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-4">
              Inquiries
            </div>
            <a
              href="mailto:hello@noctis.studio"
              className="link-underline font-mono text-sm text-bone/80"
              data-cursor="link"
            >
              hello@noctis.studio
            </a>
            <div className="mt-4 font-mono text-sm text-bone/60">
              Remote · Worldwide
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-4">
              Index
            </div>
            <ul className="space-y-2">
              {['Studio', 'Work', 'Services', 'Process', 'Contact'].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="link-underline font-mono text-sm text-bone/80"
                    data-cursor="link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-bone/10 pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:gap-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
              © 2026 Noctis Studio
            </span>
            <span className="hidden sm:block font-mono text-[10px] text-bone/20">/</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
              Built with passion by{' '}
              <a
                href="mailto:shanisaw747@gmail.com"
                className="link-underline text-bone/70 transition-colors hover:text-bone"
                data-cursor="link"
              >
                Shani Kumar
              </a>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shani Kumar on GitHub"
              className="text-bone/40 transition-colors hover:text-bone"
              data-cursor="link"
            >
              <Github className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shani Kumar on LinkedIn"
              className="text-bone/40 transition-colors hover:text-bone"
              data-cursor="link"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="mailto:shanisaw747@gmail.com"
              aria-label="Email Shani Kumar"
              className="text-bone/40 transition-colors hover:text-bone"
              data-cursor="link"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <span className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
              Designed & built in-house
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
