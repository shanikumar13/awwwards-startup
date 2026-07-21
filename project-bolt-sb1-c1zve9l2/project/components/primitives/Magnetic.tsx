'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { gsap } from 'gsap';

type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
  as?: 'div' | 'button' | 'a';
  href?: string;
  onClick?: () => void;
  'data-cursor'?: string;
  'data-cursor-label'?: string;
};

export function Magnetic({
  children,
  strength = 0.4,
  className,
  as = 'div',
  href,
  onClick,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.8,
      ease: 'expo.out',
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement>}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      href={href}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Tag>
  );
}
