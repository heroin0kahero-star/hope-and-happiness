import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapRegistered(): void {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function initScrollReveals(
  scope: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!scope) return () => {};
  ensureGsapRegistered();

  if (reducedMotion) {
    const els = scope.querySelectorAll<HTMLElement>('[data-reveal]');
    els.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    revealItems.forEach((el) => {
      const delay = Number(el.dataset.revealDelay ?? '0');
      const direction = el.dataset.reveal ?? 'up';
      const yOffset = direction === 'up' ? 30 : direction === 'down' ? -24 : 0;
      const xOffset = direction === 'left' ? 32 : direction === 'right' ? -32 : 0;

      gsap.fromTo(
        el,
        { opacity: 0, y: yOffset, x: xOffset },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.85,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    const parallaxItems = gsap.utils.toArray<HTMLElement>('[data-parallax]');
    parallaxItems.forEach((el) => {
      const amount = Number(el.dataset.parallax ?? '28');
      gsap.fromTo(
        el,
        { y: -amount },
        {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });

    const pathItems = gsap.utils.toArray<SVGPathElement>('[data-draw-path]');
    pathItems.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: path,
          start: 'top 90%',
          once: true,
        },
      });
    });
  }, scope);

  return () => ctx.revert();
}
