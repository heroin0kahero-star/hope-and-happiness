import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceData } from '../../data/services';
import { useImageToContent } from '../../animations/imageToContent';
import { FeatureMotif, SafeImage } from '../Illustrations/StudioArt';

interface ServiceCardProps {
  service: ServiceData;
}

/**
 * Intentionally distinct asymmetric compositions for each of the three therapy disciplines.
 * Clicking any card triggers the shared-element Image-to-Content transition.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const { navigateWithImage } = useImageToContent();
  const imgWrapRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => {
    navigateWithImage(service.route, imgWrapRef.current, {
      src: service.image,
      alt: service.imageAlt,
      borderRadius: service.cardLayout === 'arched' ? 48 : 30,
      bgHex: service.surfaceTint,
    });
  };

  if (service.cardLayout === 'featured') {
    return (
      <article
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        role="button"
        tabIndex={0}
        data-cursor="EXPLORE"
        className="group relative grid cursor-pointer gap-8 overflow-hidden rounded-[40px] bg-[#FDF2B8] p-6 transition-colors duration-300 hover:bg-[#fbe88f] sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12"
      >
        <div
          ref={imgWrapRef}
          className="relative aspect-[4/4] overflow-hidden rounded-[30px] bg-[#FFFDF6] lg:col-span-6 lg:aspect-[5/4]"
        >
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            fallbackBg={service.surfaceTint}
          />
        </div>

        <div className="relative lg:col-span-6 lg:pr-6">
          <FeatureMotif
            motif={service.motif}
            className="mb-5 h-16 w-16 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-12 group-hover:scale-110"
          />
          <p className="text-xs font-bold text-[#06243B]/60 tabular-nums">
            {service.index} · Core Service
          </p>
          <h3 className="font-display mt-3 text-4xl font-semibold leading-[1.04] text-[#06243B] transition-transform duration-300 group-hover:translate-x-1 sm:text-5xl">
            {service.title}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#06243B]/75">
            {service.summaryPlaceholder}
          </p>
          <div className="mt-8 inline-flex items-center gap-2.5 text-sm font-extrabold text-[#06243B]">
            <span>Explore {service.shortTitle} Therapy</span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </article>
    );
  }

  if (service.cardLayout === 'offset') {
    return (
      <article
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        role="button"
        tabIndex={0}
        data-cursor="EXPLORE"
        className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[40px] bg-[#DCF0FA] p-6 transition-colors duration-300 hover:bg-[#c8e7f7] sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#06243B]/60 tabular-nums">
              {service.index} · Core Service
            </p>
            <h3 className="font-display mt-2 text-3xl font-semibold leading-tight text-[#06243B] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
              {service.title}
            </h3>
          </div>
          <FeatureMotif
            motif={service.motif}
            className="h-14 w-16 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#06243B]/75 sm:text-base">
          {service.summaryPlaceholder}
        </p>

        <div
          ref={imgWrapRef}
          className="relative mt-7 aspect-[4/4] w-full overflow-hidden rounded-[30px] bg-[#FFFDF6]"
        >
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            fallbackBg={service.surfaceTint}
          />
        </div>

        <div className="mt-6 flex items-center justify-between text-sm font-extrabold text-[#06243B]">
          <span>Explore {service.shortTitle} Therapy</span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </article>
    );
  }

  // 'arched' layout for Behavioural Therapy
  return (
    <article
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      role="button"
      tabIndex={0}
      data-cursor="EXPLORE"
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[40px] bg-[#FFE0DA] p-6 transition-colors duration-300 hover:bg-[#ffd0c7] sm:p-9"
    >
      <div
        ref={imgWrapRef}
        className="relative aspect-[4/4] w-full overflow-hidden rounded-b-[28px] rounded-t-[180px] bg-[#FFFDF6]"
      >
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          fallbackBg={service.surfaceTint}
        />
      </div>

      <div className="mt-7 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-bold text-[#06243B]/60 tabular-nums">
              {service.index} · Core Service
            </p>
            <FeatureMotif
              motif={service.motif}
              className="h-12 w-12 transition-transform duration-500 group-hover:rotate-45"
            />
          </div>
          <h3 className="font-display mt-2 text-3xl font-semibold leading-tight text-[#06243B] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
            {service.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#06243B]/75 sm:text-base">
            {service.summaryPlaceholder}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm font-extrabold text-[#06243B]">
          <span>Explore {service.shortTitle} Therapy</span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
