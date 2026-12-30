import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { RESOURCES } from '../data/resources';
import { FinalCta } from '../components/Sections/FinalCta';
import { SafeImage, StudioIllustration } from '../components/Illustrations/StudioArt';

export default function ResourceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = RESOURCES.find((a) => a.slug === slug) ?? RESOURCES[0];
  const related = RESOURCES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article className="bg-[#FFFDF6] pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#06243B]/72 transition-colors hover:text-[#06243B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 text-sm font-bold text-[#06243B]/60">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.datePlaceholder}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimePlaceholder}</span>
          </div>

          <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.03] tracking-tight text-[#06243B]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg font-semibold leading-relaxed text-[#06243B]/75">
            {article.excerpt}
          </p>

          <div
            className="mt-10 aspect-[16/10] w-full overflow-hidden rounded-[36px] shadow-studio"
            style={{ backgroundColor: article.bgHex }}
          >
            {article.image ? (
              <SafeImage
                src={article.image}
                alt={article.imageAlt}
                className="h-full w-full object-cover object-top"
                fallbackBg={article.bgHex}
                loading="eager"
              />
            ) : article.artVariant ? (
              <StudioIllustration variant={article.artVariant} />
            ) : null}
          </div>

          <div className="mt-12 space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-semibold text-[#06243B] sm:text-3xl">
                  {sec.heading}
                </h2>
                <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed text-[#06243B]/76">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#F9F3E3] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-display mb-8 text-3xl font-semibold text-[#06243B]">
            More resource templates.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/resources/${item.slug}`}
                className="group flex flex-col justify-between rounded-[30px] bg-[#FFFDF6] p-6 transition-transform hover:-translate-y-1"
              >
                <div>
                  <p className="text-xs font-bold text-[#06243B]/58">
                    {item.category} · {item.readingTimePlaceholder}
                  </p>
                  <h3 className="font-display mt-3 text-xl font-semibold text-[#06243B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#06243B]/70">
                    {item.excerpt}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#06243B]">
                  <span>View template</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
