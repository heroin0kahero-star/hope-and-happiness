import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS, HOME_CONTENT } from '../data/site';
import { SERVICES } from '../data/services';
import { GALLERY_ITEMS } from '../data/gallery';
import { HomeHero } from '../components/Hero/HomeHero';
import { ServiceCard } from '../components/ServiceCards/ServiceCard';
import { ProgressiveBlurImage } from '../components/Transitions/ProgressiveBlurLayer';
import { Lightbox } from '../components/Gallery/Lightbox';
import { TestimonialCarousel } from '../components/Carousel/TestimonialCarousel';
import { FinalCta } from '../components/Sections/FinalCta';
import { StudioButton } from '../components/Buttons/StudioButton';
import {
  FeatureMotif,
  HandDrawnLoop,
  PlayfulStar,
  SafeImage,
  StudioIllustration,
} from '../components/Illustrations/StudioArt';

export default function Home() {
  const homeGallery = GALLERY_ITEMS.filter((item) => item.featuredOnHome);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section B: Fullscreen Clip Hero */}
      <HomeHero />

      {/* Section C: Introduction */}
      <section
        id="intro-section"
        className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-28"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="right" className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -z-10 h-44 w-44 rounded-full bg-[#DCEFD2]"
            />
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[38px] bg-[#F9F3E3] shadow-studio">
              <ProgressiveBlurImage
                id="home-intro-img"
                src={BRAND_ASSETS.creativePlay}
                alt="Illustrative mockup photo of a child happily painting geometric shapes in a bright creative room"
                borderRadius={38}
                strength={0.75}
                className="h-full w-full"
              />
            </div>
            <PlayfulStar
              className="animate-float pointer-events-none absolute -right-5 -top-5 z-20 h-12 w-12"
              color="#FF806B"
            />
          </div>

          <div data-reveal="up" data-reveal-delay="0.1" className="lg:col-span-6">
            <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#06243B] sm:text-5xl lg:text-6xl">
              {HOME_CONTENT.intro.heading}
            </h2>
            <HandDrawnLoop className="mt-4 h-10 w-36" color="#77B85A" />
            <p className="mt-5 max-w-lg text-base font-semibold leading-relaxed text-[#06243B]/75 sm:text-lg">
              {HOME_CONTENT.intro.description}
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 text-base font-extrabold text-[#06243B]"
              >
                <span className="border-b-2 border-[#F8D94A] pb-0.5 transition-colors group-hover:border-[#FF806B]">
                  {HOME_CONTENT.intro.linkLabel}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Services Interactive Showcase */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div
          data-reveal="up"
          className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-14"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#06243B] sm:text-5xl">
              Three pathways to support every child.
            </h2>
            <p className="mt-4 text-base font-semibold text-[#06243B]/70">
              Select any discipline to experience the smooth Image-to-Content transition into its full editable overview.
            </p>
          </div>
          <StudioButton to="/services" variant="outline" showArrow>
            View All Services
          </StudioButton>
        </div>

        <div className="space-y-6 lg:space-y-8">
          <div data-reveal="up">
            <ServiceCard service={SERVICES[0]} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div data-reveal="up" data-reveal-delay="0.06">
              <ServiceCard service={SERVICES[1]} />
            </div>
            <div data-reveal="up" data-reveal-delay="0.14">
              <ServiceCard service={SERVICES[2]} />
            </div>
          </div>
        </div>
      </section>

      {/* Section E: Why choose the centre */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div data-reveal="up" className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[#06243B] sm:text-5xl">
            Thoughtfully arranged for curious young minds.
          </h2>
          <p className="mt-4 text-base font-semibold text-[#06243B]/70">
            Four editable highlight blocks ready for the centre&apos;s verified strengths and approach.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CONTENT.features.map((feature, idx) => (
            <div
              key={feature.id}
              data-reveal="up"
              data-reveal-delay={String(idx * 0.07)}
              className={`${feature.accentBg} flex flex-col justify-between rounded-[34px] p-7 transition-transform duration-300 hover:-translate-y-1.5`}
            >
              <div className="flex items-start justify-between">
                <FeatureMotif motif={feature.motif} className="h-14 w-14" />
                <span className="font-display text-lg font-semibold text-[#06243B]/45 tabular-nums">
                  {feature.index}
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-xl font-semibold text-[#06243B]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#06243B]/72">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section F: Wide Immersive Therapy Experience with WebGL Progressive Blur */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div
          data-reveal="up"
          className="relative overflow-hidden rounded-[44px] bg-[#06243B] p-4 shadow-studio sm:p-6"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[34px] sm:aspect-[16/8]">
            <div data-parallax="24" className="h-[112%] w-full -translate-y-[6%]">
              <ProgressiveBlurImage
                id="home-experience-wide"
                src={BRAND_ASSETS.sensoryWide}
                alt="Wide editorial photograph of a sunlit modern sensory play room with rainbow wooden arches and stepping stones"
                borderRadius={34}
                strength={1.25}
                className="h-full w-full"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#06243B]/85 via-[#06243B]/30 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between gap-4 p-6 text-[#FFFDF6] sm:p-10 md:flex-row md:items-end lg:p-14">
              <div className="max-w-2xl">
                <p className="text-xs font-bold text-[#F8D94A]">
                  {HOME_CONTENT.experience.caption}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-5xl">
                  {HOME_CONTENT.experience.heading}
                </h2>
                <p className="mt-3 max-w-lg text-sm font-semibold leading-relaxed text-[#FFFDF6]/85 sm:text-base">
                  {HOME_CONTENT.experience.description}
                </p>
              </div>
              <StudioButton to="/gallery" variant="sunshine" showArrow>
                Tour the Gallery
              </StudioButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section G: Asymmetrical Gallery Preview */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div
          data-reveal="up"
          className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[#06243B] sm:text-5xl">
              Moments from the studio.
            </h2>
            <p className="mt-3 text-base font-semibold text-[#06243B]/70">
              Select any frame to inspect it in full-screen lightbox view.
            </p>
          </div>
          <StudioButton to="/gallery" variant="outline" showArrow>
            Open Full Gallery
          </StudioButton>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {homeGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-reveal="up"
              data-reveal-delay={String(idx * 0.06)}
              data-cursor="VIEW"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-[32px] text-left focus-visible:outline-offset-4 ${item.colSpanClass} ${
                idx === 0
                  ? 'md:col-span-2 aspect-[16/10]'
                  : idx === 1
                    ? 'md:col-span-1 aspect-[3/4] md:aspect-auto'
                    : idx === 2
                      ? 'md:col-span-1 aspect-square md:aspect-auto'
                      : idx === 3
                        ? 'md:col-span-2 aspect-[16/9]'
                        : 'md:col-span-2 aspect-[16/9]'
              }`}
              style={{ backgroundColor: item.bgHex }}
            >
              {item.src ? (
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  fallbackBg={item.bgHex}
                />
              ) : item.artVariant ? (
                <StudioIllustration
                  variant={item.artVariant}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              ) : null}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#06243B]/75 via-[#06243B]/20 to-transparent p-5 text-[#FFFDF6] opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                <div>
                  <p className="text-[11px] font-bold text-[#F8D94A]">{item.category}</p>
                  <p className="font-display text-lg font-semibold leading-tight">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFDF6] text-[#06243B]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section H: Parent Feedback Carousel (Placeholders Only) */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div data-reveal="up" className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[#06243B] sm:text-5xl">
            Parent voices.
          </h2>
          <p className="hidden text-xs font-bold text-[#06243B]/55 sm:block">
            Swipe or use arrows to browse placeholders
          </p>
        </div>
        <div data-reveal="up" data-reveal-delay="0.08">
          <TestimonialCarousel />
        </div>
      </section>

      {/* Section I: Final CTA */}
      <FinalCta />

      <Lightbox
        items={homeGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </>
  );
}
