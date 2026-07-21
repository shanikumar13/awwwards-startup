'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';
import { Magnetic } from '@/components/primitives/Magnetic';

const links = [
  { label: 'Index', href: '#hero' },
  { label: 'Studio', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.documentElement.classList.add('no-scroll');
      gsap.fromTo(
        '.menu-item',
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06, delay: 0.1 }
      );
    } else {
      document.documentElement.classList.remove('no-scroll');
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled ? 'py-4 bg-bone/70 backdrop-blur-md' : 'py-6 bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-[1600px] px-6 md:px-10 flex items-center justify-between">
          <Link
            href="#hero"
            className="font-display text-2xl tracking-tightest"
            data-cursor="link"
          >
            Noctis<span className="text-accent">.</span>
          </Link>

          <ul className="hidden md:flex items-center gap-10">
            {links.slice(0, 5).map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="link-underline font-mono text-xs uppercase tracking-widest"
                  data-cursor="link"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <Magnetic as="a" href="#contact" strength={0.3} className="hidden md:block">
            <span
              className="inline-flex items-center gap-2 rounded-full bg-ink text-bone px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-accent"
              data-cursor="link"
            >
              Start a Project
            </span>
          </Magnetic>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            data-cursor="hover"
          >
            <span className="h-px w-7 bg-ink" />
            <span className="h-px w-7 bg-ink" />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[1001] bg-ink text-bone flex flex-col justify-between p-8 transition-transform duration-700 ease-expo md:hidden ${
          open ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl">Noctis<span className="text-accent">.</span></span>
          <button onClick={() => setOpen(false)} aria-label="Close menu" data-cursor="hover">
            <X className="w-7 h-7" />
          </button>
        </div>
        <ul className="space-y-2">
          {links.map((l) => (
            <li key={l.href} className="overflow-hidden">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="menu-item block font-display text-5xl"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="font-mono text-xs uppercase tracking-widest opacity-60">
          hello@noctis.studio
        </div>
      </div>
    </>
  );
}
