import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND_ASSETS, HOME_CONTENT, SITE_INFO } from '../../data/site';
import { SERVICES } from '../../data/services';
import { runFullscreenClipIntro } from '../../animations/fullscreenClip';
import { useImageToContent } from '../../animations/imageToContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIntroReady } from '../Preloader/LogoIntro';
import { StudioButton } from '../Buttons/StudioButton';
import {
  FloatingFlower,
  PlayfulStar,
  SafeImage,
  SoftCloud,
} from '../Illustrations/StudioArt';

export function HomeHero() {
  const reducedMotion = useReducedMotion();
  const introReady = useIntroReady();
  const { navigateWithImage } = useImageToContent();

  const containerRef = useRef<HTMLElement | null>(null);
  const clipFrameRef = useRef<HTMLDivElement | null>(null);
  const heroImgRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<HTMLSpanElement[]>([]);
  const copyRefs = useRef<HTMLDivElement[]>([]);
  const tileRefs = useRef<HTMLButtonElement[]>([]);
  const shapeRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!introReady) return;
    const cleanup = runFullscreenClipIntro(
      {
        container: containerRef.current,
        clipFrame: clipFrameRef.current,
        heroImg: heroImgRef.current,
        headlineLines: lineRefs.current.filter(Boolean),
        copyElements: copyRefs.current.filter(Boolean),
        tiles: tileRefs.current.filter(Boolean),
        floatingShapes: shapeRefs.current.filter(Boolean),
      },
      reducedMotion
    );
    return cleanup;
  }, [introReady, reducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip bg-[#FFFDF6] pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      {/* Subtle studio dotted field */}
      <div
        aria-hidden="true"
        className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-[78%] opacity-70"
      />

      {/* Playful ambient floating SVG accents */}
      <div
        ref={(el) => {
          if (el) shapeRefs.current[0] = el;
        }}
        className="pointer-events-none absolute left-4 top-28 z-10 hidden sm:block lg:left-[3%] lg:top-36"
      >
        <PlayfulStar className="animate-float h-10 w-10 lg:h-14 lg:w-14" color="#F8D94A" />
      </div>
      <div
        ref={(el) => {
          if (el) shapeRefs.current[1] = el;
        }}
        className="pointer-events-none absolute right-6 top-24 z-10 hidden md:block lg:right-[4%] lg:top-28"
      >
        <FloatingFlower
          className="animate-float-slow h-14 w-14 lg:h-20 lg:w-20"
          petalColor="#FF806B"
          centerColor="#F8D94A"
        />
      </div>
      <div
        ref={(el) => {
          if (el) shapeRefs.current[2] = el;
        }}
        className="pointer-events-none absolute bottom-44 left-[2%] z-10 hidden xl:block"
      >
        <SoftCloud className="animate-float-slow h-14 w-24 opacity-80" color="#8CCCEB" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top headline + actions block */}
        <div className="grid items-end gap-8 pb-8 lg:grid-cols-12 lg:pb-10">
          <div className="lg:col-span-8">
            <div
              ref={(el) => {
                if (el) copyRefs.current[0] = el;
              }}
              className="mb-4 flex flex-wrap items-center gap-2.5 text-sm font-bold text-[#06243B]/65"
            >
              <span>{SITE_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_INFO.locationReference}</span>
            </div>

            <h1 className="font-display text-[clamp(2.9rem,7.2vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.025em] text-[#06243B]">
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    if (el) lineRefs.current[0] = el;
                  }}
                  className="block"
                >
                  {HOME_CONTENT.hero.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  ref={(el) => {
                    if (el) lineRefs.current[1] = el;
                  }}
                  className="block text-[#06243B]"
                >
                  Big{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10">possibilities.</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-0 -z-0 h-[0.28em] w-full rounded-full bg-[#F8D94A]"
                    />
                  </span>
                </span>
              </span>
            </h1>
          </div>

          <div
            ref={(el) => {
              if (el) copyRefs.current[1] = el;
            }}
            className="flex flex-col items-start gap-5 lg:col-span-4 lg:pb-3"
          >
            <p className="max-w-sm text-base font-semibold leading-relaxed text-[#06243B]/75">
              {HOME_CONTENT.hero.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <StudioButton to="/contact" variant="primary" showArrow cursorLabel="BOOK">
                {HOME_CONTENT.hero.primaryCta}
              </StudioButton>
              <StudioButton to="/services" variant="outline">
                {HOME_CONTENT.hero.secondaryCta}
              </StudioButton>
            </div>
          </div>
        </div>

        {/* Fullscreen Clip Effect primary visual frame */}
        <div className="relative">
          <div
            ref={clipFrameRef}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[36px] bg-[#F9F3E3] shadow-studio sm:aspect-[16/8.6] lg:aspect-[16/7.6]"
          >
            <div ref={heroImgRef} className="h-full w-full">
              <SafeImage
                src={BRAND_ASSETS.heroRoom}
                alt="Illustrative mockup photo of a joyful child walking across wooden stepping boards in a sunlit paediatric therapy studio"
                className="h-full w-full object-cover object-[center_35%]"
                fallbackBg="#F9F3E3"
                loading="eager"
              />
            </div>

            {/* Subtle measured bottom gradient scrim for scroll indicator legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06243B]/55 via-[#06243B]/15 to-transparent"
            />

            {/* Scroll prompt tucked cleanly inside bottom edge */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FFFDF6] sm:bottom-7 sm:left-8 sm:right-8">
              <p className="text-xs font-bold text-[#FFFDF6]/90 sm:text-sm">
                Illustrative mockup photography · Editable placeholders
              </p>
              <a
                href="#intro-section"
                aria-label="Scroll to introduction"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF6] text-[#06243B] transition-transform duration-200 hover:translate-y-0.5"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Revealed secondary tile row (FullscreenClipEffect/index2 inspiration) */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-6 lg:gap-5">
            {SERVICES.map((service, idx) => (
              <button
                key={service.slug}
                ref={(el) => {
                  if (el) tileRefs.current[idx] = el;
                }}
                type="button"
                data-cursor="OPEN"
                onClick={(e) => {
                  const thumb = e.currentTarget.querySelector<HTMLElement>('[data-tile-thumb]');
                  navigateWithImage(service.route, thumb, {
                    src: service.image,
                    alt: service.imageAlt,
                    borderRadius: 18,
                    bgHex: service.surfaceTint,
                  });
                }}
                className="group flex items-center gap-4 rounded-[26px] border border-[#06243B]/8 p-3 text-left transition-transform duration-200 hover:-translate-y-1"
                style={{ backgroundColor: service.surfaceTint }}
              >
                <div
                  data-tile-thumb
                  className="h-16 w-16 shrink-0 overflow-hidden rounded-[18px] bg-[#FFFDF6] sm:h-[72px] sm:w-[72px]"
                >
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    fallbackBg={service.surfaceTint}
                    loading="eager"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#06243B]/60 tabular-nums">
                    {service.index}
                  </p>
                  <p className="font-display truncate text-lg font-semibold text-[#06243B]">
                    {service.title}
                  </p>
                  <p className="text-xs font-semibold text-[#06243B]/65">
                    Explore discipline
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
