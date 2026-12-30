import gsap from 'gsap';
import { ensureGsapRegistered } from './scrollAnimations';

export interface HeroClipRefs {
  container: HTMLElement | null;
  clipFrame: HTMLElement | null;
  heroImg: HTMLElement | null;
  headlineLines: HTMLElement[];
  copyElements: HTMLElement[];
  tiles: HTMLElement[];
  floatingShapes: HTMLElement[];
}

/**
 * Fullscreen Clip Effect inspired by Codrops FullscreenClipEffect/index2.html.
 * Morphs a rounded clip-path mask from a generous centred window to a crisp editorial frame,
 * scales the inner photograph, and reveals supporting mini-tile frames.
 */
export function runFullscreenClipIntro(
  refs: HeroClipRefs,
  reducedMotion: boolean
): () => void {
  ensureGsapRegistered();
  const {
    container,
    clipFrame,
    heroImg,
    headlineLines,
    copyElements,
    tiles,
    floatingShapes,
  } = refs;

  if (!container || !clipFrame) return () => {};

  if (reducedMotion) {
    gsap.set(clipFrame, {
      clipPath: 'inset(0% 0% 0% 0% round 32px)',
      opacity: 1,
    });
    if (heroImg) gsap.set(heroImg, { scale: 1 });
    if (headlineLines.length) gsap.set(headlineLines, { y: 0, opacity: 1 });
    if (copyElements.length) gsap.set(copyElements, { y: 0, opacity: 1 });
    if (tiles.length) gsap.set(tiles, { y: 0, opacity: 1, scale: 1 });
    if (floatingShapes.length) gsap.set(floatingShapes, { scale: 1, opacity: 1 });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' } });

    gsap.set(clipFrame, {
      clipPath: 'inset(14% 12% 16% 12% round 96px)',
      opacity: 1,
    });
    if (heroImg) gsap.set(heroImg, { scale: 1.24 });
    if (headlineLines.length) gsap.set(headlineLines, { yPercent: 105, opacity: 0 });
    if (copyElements.length) gsap.set(copyElements, { y: 20, opacity: 0 });
    if (tiles.length) gsap.set(tiles, { y: 36, opacity: 0, scale: 0.92 });
    if (floatingShapes.length) gsap.set(floatingShapes, { scale: 0.65, opacity: 0 });

    tl.to(clipFrame, {
      clipPath: 'inset(4% 3% 4% 3% round 56px)',
      duration: 0.72,
      ease: 'power3.inOut',
    })
      .to(
        clipFrame,
        {
          clipPath: 'inset(0% 0% 0% 0% round 36px)',
          duration: 0.7,
          ease: 'expo.out',
        },
        '>-0.18'
      )
      .to(
        heroImg,
        {
          scale: 1,
          duration: 1.4,
          ease: 'expo.out',
        },
        0
      )
      .to(
        headlineLines,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        },
        0.2
      )
      .to(
        copyElements,
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.48
      )
      .to(
        tiles,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'back.out(1.25)',
          clearProps: 'transform',
        },
        0.58
      )
      .to(
        floatingShapes,
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'back.out(1.5)',
          clearProps: 'transform',
        },
        0.42
      );

    // Subtle scroll-driven clip & depth transition moving from hero into section C
    gsap.to(clipFrame, {
      clipPath: 'inset(2.5% 2% 2.5% 2% round 48px)',
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.65,
      },
    });
    if (heroImg) {
      gsap.to(heroImg, {
        scale: 1.09,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
    }
  }, container);

  return () => ctx.revert();
}
