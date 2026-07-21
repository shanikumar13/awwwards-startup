'use client';

import { useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type ImageRevealProps = {
  children?: ReactNode;
  className?: string;
  imgClassName?: string;
  src: string;
  alt: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
};

export function ImageReveal({
  children,
  className,
  imgClassName,
  src,
  alt,
  delay = 0,
  direction = 'up',
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const setRef = (el: HTMLDivElement | null) => {
    (wrapRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    if (!el) return;
    const img = el.querySelector('img');
    const clip = el.querySelector('[data-clip]') as HTMLElement;
    if (!img || !clip) return;

    const clipFrom = {
      up: { scaleY: 0, transformOrigin: 'bottom' },
      down: { scaleY: 0, transformOrigin: 'top' },
      left: { scaleX: 0, transformOrigin: 'right' },
      right: { scaleX: 0, transformOrigin: 'left' },
    }[direction];

    gsap.set(clip, clipFrom as gsap.TweenVars);
    gsap.set(img, { scale: 1.4 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(clip, {
          scaleX: 1,
          scaleY: 1,
          duration: 1.2,
          ease: 'expo.out',
          delay,
        });
        gsap.to(img, {
          scale: 1,
          duration: 1.6,
          ease: 'expo.out',
          delay,
        });
      },
    });
  };

  return (
    <div ref={setRef} className={className} style={{ position: 'relative', overflow: 'hidden' }}>
      <div data-clip className="absolute inset-0" style={{ background: 'var(--color-ink)' }} />
      <img
        src={src}
        alt={alt}
        className={imgClassName}
        style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
      {children}
    </div>
  );
}
