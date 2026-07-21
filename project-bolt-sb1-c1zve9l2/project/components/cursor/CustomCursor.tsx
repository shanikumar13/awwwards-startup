'use client';

import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'hover' | 'view' | 'drag' | 'link' | 'text';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setHidden(true);
      return;
    }

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const labelEl = labelRef.current!;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;
    let downScale = 1;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      gsapSet(dot, { x: pos.x, y: pos.y });
    };

    const gsapSet = (el: HTMLElement, v: Record<string, number>) => {
      el.style.transform = `translate3d(${v.x}px, ${v.y}px, 0) translate(-50%, -50%)`;
    };

    const render = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      const stretchX = 1 + Math.abs(pos.x - ringPos.x) * 0.004;
      const stretchY = 1 + Math.abs(pos.y - ringPos.y) * 0.004;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${downScale * (1 / stretchX)}, ${downScale * (1 / stretchY)})`;
      labelEl.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(20px, 20px)`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onDown = () => {
      downScale = 0.6;
    };
    const onUp = () => {
      downScale = 1;
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(
        'a, button, [data-cursor], input, textarea, [role="button"]'
      );
      if (!target) {
        setVariant('default');
        setLabel('');
        return;
      }
      const c = target.dataset.cursor;
      const l = target.dataset.cursorLabel;
      if (c) {
        setVariant(c as CursorVariant);
        setLabel(l || '');
      } else if (target.tagName === 'A' || target.getAttribute('role') === 'button') {
        setVariant('link');
        setLabel('');
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setVariant('text');
        setLabel('');
      } else {
        setVariant('hover');
        setLabel('');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (hidden) return null;

  const ringSize =
    variant === 'view' ? 96 : variant === 'hover' ? 56 : variant === 'drag' ? 88 : 40;
  const dotSize = variant === 'text' ? 0 : variant === 'view' ? 0 : 6;
  const blend =
    variant === 'view' || variant === 'drag' ? 'normal' : 'difference';

  return (
    <>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 z-[10000] rounded-full bg-bone pointer-events-none mix-blend-difference"
        style={{
          width: dotSize,
          height: dotSize,
          transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease',
          opacity: dotSize === 0 ? 0 : 1,
        }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 z-[9999] rounded-full border border-ink pointer-events-none flex items-center justify-center"
        style={{
          width: ringSize,
          height: ringSize,
          mixBlendMode: blend,
          transition:
            'width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), background-color 0.3s ease, border-color 0.3s ease',
          backgroundColor:
            variant === 'view' ? 'rgba(255,77,46,0.95)' : 'transparent',
          borderColor: variant === 'view' ? 'transparent' : 'rgba(10,10,10,0.4)',
        }}
        aria-hidden="true"
      >
        {label && (
          <span
            className="font-mono uppercase tracking-widest"
            style={{ fontSize: 10, color: 'var(--color-bone)' }}
          >
            {label}
          </span>
        )}
      </div>
      <span
        ref={labelRef}
        className="fixed left-0 top-0 z-[10001] pointer-events-none font-mono uppercase tracking-widest"
        style={{ fontSize: 10, opacity: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
