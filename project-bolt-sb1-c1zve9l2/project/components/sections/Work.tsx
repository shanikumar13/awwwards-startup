'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
};

const projects: Project[] = [
  {
    id: 'p1',
    title: 'Halcyon',
    category: 'Brand Identity · Web',
    year: '2026',
    image: 'https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  {
    id: 'p2',
    title: 'Ember & Oak',
    category: 'Art Direction · Packaging',
    year: '2025',
    image: 'https://images.pexels.com/photos/1666816/pexels-photo-1666816.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  {
    id: 'p3',
    title: 'Meridian',
    category: 'Web Experience · Motion',
    year: '2025',
    image: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  {
    id: 'p4',
    title: 'Vanta Labs',
    category: 'Brand System · 3D',
    year: '2024',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
];

export function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-row', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);

    const onMove = (e: MouseEvent) => {
      if (!previewRef.current) return;
      gsap.to(previewRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: 'expo.out',
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section id="work" ref={ref} className="py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-12 md:mb-20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink/50">
              (03) — Selected Work
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tightest">
              Recent chapters
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink/60 link-underline"
            data-cursor="link"
          >
            Full Archive <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <div className="border-t border-ink/15">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href="#contact"
              className="work-row group grid grid-cols-12 gap-4 items-center py-7 md:py-10 border-b border-ink/15 transition-colors hover:bg-ink/[0.03] px-2 md:px-6"
              data-cursor="view"
              data-cursor-label="View"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="col-span-1 font-mono text-xs text-ink/40">
                0{i + 1}
              </div>
              <h3 className="col-span-7 md:col-span-5 font-display text-3xl md:text-6xl tracking-tightest transition-transform duration-500 ease-expo group-hover:translate-x-3">
                {p.title}
              </h3>
              <div className="hidden md:block col-span-4 font-mono text-xs uppercase tracking-widest text-ink/60">
                {p.category}
              </div>
              <div className="col-span-4 md:col-span-2 flex items-center justify-end gap-3">
                <span className="font-mono text-xs text-ink/50">{p.year}</span>
                <ArrowUpRight className="w-5 h-5 text-ink/40 group-hover:text-accent transition-colors duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Floating image preview */}
      <div
        ref={previewRef}
        className="pointer-events-none fixed top-0 left-0 z-[900] w-64 h-80 md:w-96 md:h-[28rem] rounded-lg overflow-hidden hidden md:block"
        style={{
          opacity: active !== null ? 1 : 0,
          transform: 'translate(-50%, -50%)',
          transition: 'opacity 0.4s ease',
        }}
        aria-hidden="true"
      >
        {projects.map((p, i) => (
          <img
            key={p.id}
            src={p.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            style={{ opacity: active === i ? 1 : 0 }}
          />
        ))}
      </div>
    </section>
  );
}
