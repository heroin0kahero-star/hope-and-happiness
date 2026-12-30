import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Custom Cursor 017 — inspired by Codrops Sketch 017 (017-custom-cursor-filter-5).
 * SVG stroked circle with subtle feTurbulence + feDisplacementMap distortion filter.
 * Strictly desktop fine-pointer only; preserves native pointer selection and touch UX.
 */
export function CustomCursor017() {
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isWide = useMediaQuery('(min-width: 1024px)');
  const enabled = isFinePointer && isWide && !reducedMotion;

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);

  const visibleRef = useRef(false);
  const [label, setLabel] = useState<string>('');
  const [mode, setMode] = useState<'default' | 'link' | 'media' | 'button'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3.out' });

    const turbObj = { scale: 2, freq: 0.025 };

    const setFilter = (scale: number, freq: number) => {
      gsap.to(turbObj, {
        scale,
        freq,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          dispRef.current?.setAttribute('scale', turbObj.scale.toFixed(2));
          turbRef.current?.setAttribute(
            'baseFrequency',
            `${turbObj.freq.toFixed(4)} ${turbObj.freq.toFixed(4)}`
          );
        },
      });
    };

    const setCursorVisible = (next: boolean) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorNode = target.closest<HTMLElement>('[data-cursor]');
      const customLabel = cursorNode?.dataset.cursor ?? '';
      const interactiveBtn = target.closest('button');
      const interactiveLink = target.closest('a');
      const isInput = target.closest('input, textarea, select');

      if (isInput) {
        setCursorVisible(false);
        return;
      }

      setCursorVisible(true);

      if (customLabel) {
        setLabel(customLabel);
        setMode('media');
        setFilter(7.5, 0.045);
      } else if (interactiveBtn) {
        setLabel('');
        setMode('button');
        setFilter(5, 0.036);
      } else if (interactiveLink) {
        setLabel('');
        setMode('link');
        setFilter(4.2, 0.032);
      } else {
        setLabel('');
        setMode('default');
        setFilter(1.6, 0.022);
      }
    };

    const handleLeave = () => setCursorVisible(false);
    const handleEnter = () => setCursorVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === 'media' ? 92 : mode === 'button' ? 56 : mode === 'link' ? 50 : 34;
  const strokeColor =
    mode === 'media' ? '#FF806B' : mode === 'button' ? '#06243B' : '#06243B';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      style={{
        opacity: visible ? 1 : 0,
        width: 110,
        height: 110,
      }}
    >
      <svg
        width="110"
        height="110"
        viewBox="0 0 110 110"
        className="overflow-visible"
      >
        <defs>
          <filter
            id="codrops-cursor-017-filter"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.025 0.025"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <circle
          ref={circleRef}
          cx="55"
          cy="55"
          r={size / 2}
          fill={mode === 'media' ? 'rgba(255, 253, 246, 0.92)' : 'transparent'}
          stroke={strokeColor}
          strokeWidth={mode === 'media' ? 2 : 1.75}
          filter="url(#codrops-cursor-017-filter)"
          className="transition-[r,fill,stroke] duration-200 ease-out"
        />
      </svg>
      {label && (
        <span
          className="font-display absolute inset-0 flex items-center justify-center text-[11px] font-semibold tracking-[0.08em] text-[#06243B]"
        >
          {label}
        </span>
      )}
    </div>
  );
}
