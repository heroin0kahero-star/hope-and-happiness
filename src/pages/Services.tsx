import { SERVICES } from '../data/services';
import { ServiceCard } from '../components/ServiceCards/ServiceCard';
import { FinalCta } from '../components/Sections/FinalCta';
import {
  FloatingFlower,
  PlayfulStar,
} from '../components/Illustrations/StudioArt';

export default function Services() {
  return (
    <>
      <section className="relative overflow-x-clip bg-[#FFFDF6] pb-12 pt-28 sm:pt-36 lg:pb-16 lg:pt-40">
        <div
          aria-hidden="true"
          className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-full opacity-60"
        />
        <FloatingFlower
          className="animate-float-slow pointer-events-none absolute right-[6%] top-28 hidden h-20 w-20 md:block"
          petalColor="#8CCCEB"
          centerColor="#F8D94A"
        />
        <PlayfulStar
          className="animate-float pointer-events-none absolute left-[4%] top-44 hidden h-10 w-10 lg:block"
          color="#FF806B"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-bold text-[#06243B]/65">
            Services · Three Core Disciplines
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
            Playful, child-centred therapy pathways.
          </h1>
          <p className="mt-6 max-w-2xl text-base font-semibold leading-relaxed text-[#06243B]/75 sm:text-lg">
            [ADD SERVICES OVERVIEW DESCRIPTION — SELECT ANY DISCIPLINE BELOW TO OPEN ITS FULL PAGE WITH IMAGE-TO-CONTENT TRANSITION]
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="space-y-8">
          <div data-reveal="up">
            <ServiceCard service={SERVICES[0]} />
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div data-reveal="up" data-reveal-delay="0.06">
              <ServiceCard service={SERVICES[1]} />
            </div>
            <div data-reveal="up" data-reveal-delay="0.12">
              <ServiceCard service={SERVICES[2]} />
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
