import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  RESOURCE_CATEGORIES,
  RESOURCES,
  type ResourceCategory,
} from '../data/resources';
import { FinalCta } from '../components/Sections/FinalCta';
import {
  FloatingFlower,
  SafeImage,
  StudioIllustration,
} from '../components/Illustrations/StudioArt';

export default function Resources() {
  const [category, setCategory] = useState<ResourceCategory>('All');

  const filtered =
    category === 'All'
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === category);

  return (
    <>
      <section className="relative overflow-x-clip bg-[#FFFDF6] pb-10 pt-28 sm:pt-36 lg:pb-14 lg:pt-40">
        <div
          aria-hidden="true"
          className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-full opacity-60"
        />
        <FloatingFlower
          className="animate-float-slow pointer-events-none absolute right-[7%] top-28 hidden h-20 w-20 md:block"
          petalColor="#B9A9E8"
          centerColor="#F8D94A"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-bold text-[#06243B]/65">
            Resources · Editable Article Templates
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
            Notes &amp; guides for families.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-[#06243B]/75">
            All entries below use placeholder titles, dates, and excerpts ready for future therapist-authored articles.
          </p>

          <div
            role="tablist"
            aria-label="Filter resources"
            className="mt-8 flex flex-wrap gap-2"
          >
            {RESOURCE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[42px] rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-[#06243B] text-[#FFFDF6]'
                      : 'bg-[#F9F3E3] text-[#06243B]/75 hover:bg-[#8CCCEB] hover:text-[#06243B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/resources/${article.slug}`}
              data-cursor="READ"
              className="group flex flex-col overflow-hidden rounded-[36px] border border-[#06243B]/8 bg-[#FFFDF6] p-4 shadow-[0_14px_34px_-24px_rgba(6,36,59,0.2)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-[26px]"
                style={{ backgroundColor: article.bgHex }}
              >
                {article.image ? (
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    fallbackBg={article.bgHex}
                  />
                ) : article.artVariant ? (
                  <StudioIllustration
                    variant={article.artVariant}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
              </div>

              <div className="flex flex-1 flex-col justify-between px-2 pb-3 pt-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#06243B]/58">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.datePlaceholder}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTimePlaceholder}</span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-semibold leading-snug text-[#06243B]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#06243B]/72">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm font-extrabold text-[#06243B]">
                  <span>Open article template</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F9F3E3] transition-colors group-hover:bg-[#06243B] group-hover:text-[#FFFDF6]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
