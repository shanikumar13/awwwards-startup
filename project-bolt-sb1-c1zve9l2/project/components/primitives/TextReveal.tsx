'use client';

import { useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type TextRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  once?: boolean;
};

export function TextReveal({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  as = 'div',
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  const animate = (el: HTMLElement) => {
    const text = el.textContent || '';
    el.innerHTML = text
      .split('')
      .map((c) => (c === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${c}</span>`))
      .join('');
    const chars = el.querySelectorAll('.char');
    gsap.set(chars, { yPercent: 110, opacity: 0 });
    gsap.to(chars, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'expo.out',
      stagger,
      delay,
    });
  };

  const observe = (el: HTMLElement) => {
    if (!el.textContent) return;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once,
      onEnter: () => animate(el),
    });
  };

  const setRef = (el: HTMLElement | null) => {
    (ref as React.MutableRefObject<HTMLElement | null>).current = el;
    if (el && el.textContent) {
      const text = el.textContent;
      el.setAttribute('data-text', text);
      el.innerHTML = text
        .split('')
        .map((c) =>
          c === ' '
            ? '<span class="line-mask"><span class="char">&nbsp;</span></span>'
            : `<span class="line-mask"><span class="char">${c}</span></span>`
        )
        .join('');
      const chars = el.querySelectorAll('.char');
      gsap.set(chars, { yPercent: 110 });
      observe(el);
    }
  };

  const Tag = as as React.ElementType;

  return (
    <Tag ref={setRef as React.RefCallback<HTMLElement>} className={className}>
      {children}
    </Tag>
  );
}
