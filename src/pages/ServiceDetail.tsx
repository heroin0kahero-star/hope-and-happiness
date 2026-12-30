import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Maximize2 } from 'lucide-react';
import { SERVICES, type ServiceData } from '../data/services';
import { useImageToContent } from '../animations/imageToContent';
import { ServiceCard } from '../components/ServiceCards/ServiceCard';
import { Lightbox } from '../components/Gallery/Lightbox';
import { FinalCta } from '../components/Sections/FinalCta';
import { StudioButton } from '../components/Buttons/StudioButton';
import {
  FeatureMotif,
  PlayfulStar,
  SafeImage,
  StudioIllustration,
} from '../components/Illustrations/StudioArt';

export function ServiceDetail({ service }: { service: ServiceData }) {
  const { registerHeroTarget } = useImageToContent();
  const heroMediaRef = useRef<HTMLDivElement | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(service.faqs[0]?.id ?? null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    registerHeroTarget(service.route, heroMediaRef.current);
    return () => registerHeroTarget(service.route, null);
  }, [registerHeroTarget, service.route]);

  useEffect(() => {
    setOpenFaqId(service.faqs[0]?.id ?? null);
  }, [service.slug, service.faqs]);

  const related = SERVICES.filter((s) => s.slug !== service.slug);

  const lightboxItems = service.galleryImages.map((g, i) => ({
    id: g.id,
    title: `${service.title} — Study ${i + 1}`,
    caption: g.caption,
    category: service.title,
    src: g.src,
    alt: g.alt,
    artVariant: g.artVariant,
    bgHex: g.bgHex,
  }));

  return (
    <>
      {/* Cinematic Service Hero receiving Image-to-Content target */}
      <section
        className="relative overflow-x-clip pb-16 pt-28 sm:pt-36 lg:pb-24"
        style={{
          background: `linear-gradient(180deg, ${service.surfaceTint} 0%, #FFFDF6 92%)`,
        }}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#06243B]/72 transition-colors hover:text-[#06243B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <FeatureMotif motif={service.motif} className="h-14 w-14" />
                <p className="text-sm font-bold text-[#06243B]/65 tabular-nums">
                  {service.index} · Therapy Discipline
                </p>
              </div>
              <h1 className="font-display mt-5 text-[clamp(2.8rem,5.8vw,5rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
                {service.title}
              </h1>
              <p className="mt-6 max-w-lg text-base font-semibold leading-relaxed text-[#06243B]/78 sm:text-lg">
                {service.introPlaceholder}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <StudioButton to="/contact" variant="primary" showArrow cursorLabel="BOOK">
                  Book a Session
                </StudioButton>
                <StudioButton to="/gallery" variant="outline">
                  View Studio Gallery
                </StudioButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                ref={heroMediaRef}
                className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[40px] bg-[#FFFDF6] shadow-studio lg:aspect-[5/5.2]"
              >
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover object-top"
                  fallbackBg={service.surfaceTint}
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Service Details + Highlights */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal="up" className="space-y-8 lg:col-span-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#06243B] sm:text-4xl">
                Service overview.
              </h2>
              <p className="mt-4 text-base font-semibold leading-relaxed text-[#06243B]/75">
                {service.detailsPlaceholder}
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#06243B]">
                Related information.
              </h3>
              <p className="mt-3 text-base font-semibold leading-relaxed text-[#06243B]/72">
                {service.relatedInfoPlaceholder}
              </p>
            </div>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="0.08"
            className="grid gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            {service.highlights.map((hl, idx) => (
              <div
                key={hl.label}
                className="flex flex-col justify-between rounded-[30px] border border-[#06243B]/8 bg-[#FFFDF6] p-6 shadow-[0_12px_28px_-22px_rgba(6,36,59,0.2)]"
              >
                <span
                  className="font-display text-sm font-semibold tabular-nums"
                  style={{ color: service.accentHex }}
                >
                  0{idx + 1}
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-semibold text-[#06243B]">
                    {hl.label}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#06243B]/68">
                    {hl.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Gallery */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div data-reveal="up" className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold text-[#06243B] sm:text-4xl">
            Space &amp; play materials.
          </h2>
          <PlayfulStar className="h-9 w-9" color={service.secondaryHex} />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {service.galleryImages.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              data-reveal="up"
              data-reveal-delay={String(idx * 0.06)}
              data-cursor="VIEW"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/4] overflow-hidden rounded-[32px] text-left"
              style={{ backgroundColor: g.bgHex }}
            >
              {g.src ? (
                <SafeImage
                  src={g.src}
                  alt={g.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  fallbackBg={g.bgHex}
                />
              ) : g.artVariant ? (
                <StudioIllustration
                  variant={g.artVariant}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              ) : null}
              <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF6] text-[#06243B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FAQ Placeholders Accordion */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div data-reveal="up" className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold text-[#06243B] sm:text-4xl">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-[#06243B]/68">
              Replace these placeholder questions and answers with clinic-verified guidance.
            </p>
          </div>
          <div className="space-y-4 lg:col-span-8">
            {service.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[28px] border border-[#06243B]/10 bg-[#FFFDF6]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-[#06243B]">
                      {faq.question}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F9F3E3] text-[#06243B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm font-semibold leading-relaxed text-[#06243B]/72">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#F9F3E3] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-display mb-10 text-3xl font-semibold text-[#06243B] sm:text-4xl">
            Explore related services.
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </>
  );
}
