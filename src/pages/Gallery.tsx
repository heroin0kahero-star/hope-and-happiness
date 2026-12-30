import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import { Lightbox } from '../components/Gallery/Lightbox';
import { FinalCta } from '../components/Sections/FinalCta';
import {
  PlayfulStar,
  SafeImage,
  StudioIllustration,
} from '../components/Illustrations/StudioArt';

export default function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <>
      <section className="relative overflow-x-clip bg-[#FFFDF6] pb-10 pt-28 sm:pt-36 lg:pb-14 lg:pt-40">
        <div
          aria-hidden="true"
          className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-full opacity-60"
        />
        <PlayfulStar
          className="animate-float pointer-events-none absolute right-[8%] top-32 hidden h-14 w-14 md:block"
          color="#77B85A"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-bold text-[#06243B]/65">
            Gallery · Mockup Visual Library
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
            Inside our playful world.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-[#06243B]/75">
            A mix of illustrative studio photographs and custom editorial artwork. Click any frame to browse full-screen with keyboard arrows or touch swipe.
          </p>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter gallery items"
            className="mt-8 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[42px] rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-[#06243B] text-[#FFFDF6]'
                      : 'bg-[#F9F3E3] text-[#06243B]/75 hover:bg-[#F8D94A] hover:text-[#06243B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetrical Masonry-Style Grid */}
      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-cursor="VIEW"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-[34px] text-left transition-transform duration-300 hover:-translate-y-1 ${
                idx % 5 === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/4.2]'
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

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#06243B]/80 via-[#06243B]/25 to-transparent p-6 text-[#FFFDF6] opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                <div>
                  <p className="text-xs font-bold text-[#F8D94A]">{item.category}</p>
                  <p className="font-display mt-0.5 text-xl font-semibold leading-tight">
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

      <FinalCta />

      <Lightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </>
  );
}
