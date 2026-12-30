import { HOME_CONTENT } from '../../data/site';
import { StudioButton } from '../Buttons/StudioButton';
import {
  FloatingFlower,
  PlayfulStar,
  RainbowArch,
} from '../Illustrations/StudioArt';

export function FinalCta() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div
        data-reveal="up"
        className="relative overflow-hidden rounded-[44px] bg-[#F8D94A] px-6 py-16 text-[#06243B] shadow-studio sm:px-12 sm:py-20 lg:px-20 lg:py-24"
      >
        <RainbowArch className="pointer-events-none absolute -bottom-8 -right-8 w-56 opacity-90 sm:w-72 lg:w-96" />
        <FloatingFlower
          className="animate-float pointer-events-none absolute -left-8 top-6 h-24 w-24 opacity-90 sm:h-32 sm:w-32"
          petalColor="#FF806B"
          centerColor="#FFFDF6"
        />
        <PlayfulStar
          className="animate-float-slow pointer-events-none absolute right-[18%] top-10 hidden h-12 w-12 sm:block"
          color="#FFFDF6"
        />

        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
            {HOME_CONTENT.finalCta.heading}
          </h2>
          <p className="mt-5 max-w-lg text-base font-semibold leading-relaxed text-[#06243B]/80 sm:text-lg">
            {HOME_CONTENT.finalCta.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <StudioButton to="/contact" variant="primary" showArrow cursorLabel="BOOK">
              {HOME_CONTENT.finalCta.primaryCta}
            </StudioButton>
            <StudioButton to="/contact" variant="outline">
              {HOME_CONTENT.finalCta.secondaryCta}
            </StudioButton>
          </div>
        </div>
      </div>
    </section>
  );
}
