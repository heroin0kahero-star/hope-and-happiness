import { BRAND_ASSETS, SITE_INFO, TEAM_PLACEHOLDERS } from '../data/site';
import { ProgressiveBlurImage } from '../components/Transitions/ProgressiveBlurLayer';
import { FinalCta } from '../components/Sections/FinalCta';
import { StudioButton } from '../components/Buttons/StudioButton';
import {
  FeatureMotif,
  FloatingFlower,
  HandDrawnLoop,
  PlayfulStar,
  RainbowArch,
  SafeImage,
} from '../components/Illustrations/StudioArt';

export default function About() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-x-clip bg-[#FFFDF6] pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
        <div
          aria-hidden="true"
          className="studio-dots pointer-events-none absolute inset-x-0 top-0 h-full opacity-60"
        />
        <PlayfulStar
          className="animate-float pointer-events-none absolute right-[8%] top-28 hidden h-14 w-14 md:block"
          color="#F8D94A"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl">
            <p className="text-sm font-bold text-[#06243B]/65">
              About · {SITE_INFO.locationReference}
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#06243B]">
              Meet the people behind the progress.
            </h1>
            <p className="mt-6 max-w-2xl text-base font-semibold leading-relaxed text-[#06243B]/75 sm:text-lg">
              [ADD ABOUT PAGE HERO INTRODUCTION — EDITABLE PLACEHOLDER]
            </p>
          </div>

          <div
            data-reveal="up"
            className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-[38px] bg-[#FDF2B8] shadow-studio lg:col-span-8 lg:aspect-auto lg:min-h-[420px]">
              <ProgressiveBlurImage
                id="about-hero-wide"
                src={BRAND_ASSETS.sensoryWide}
                alt="Sunlit modern paediatric sensory therapy studio room"
                borderRadius={38}
                strength={0.9}
                className="h-full w-full"
              />
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[38px] bg-[#06243B] p-8 text-[#FFFDF6] lg:col-span-4">
              <RainbowArch className="pointer-events-none absolute -bottom-6 -right-8 w-44 opacity-80" />
              <div className="relative">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Hope & Happiness Pediatric Therapy Centre logo"
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-[#FFFDF6]/25"
                />
                <h2 className="font-display mt-6 text-3xl font-semibold leading-tight">
                  Every child has a journey.
                </h2>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#FFFDF6]/78">
                  [ADD SHORT BRAND PHILOSOPHY OR MISSION STATEMENT]
                </p>
              </div>
              <p className="relative mt-8 text-xs font-bold text-[#F8D94A]">
                @{SITE_INFO.instagramHandle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Introduction & Brand Story */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div data-reveal="up" className="lg:col-span-5">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] text-[#06243B] sm:text-5xl">
              An environment built for growth.
            </h2>
            <HandDrawnLoop className="mt-4 h-10 w-36" color="#FF806B" />
            <p className="mt-5 text-base font-semibold leading-relaxed text-[#06243B]/75">
              [ADD CLINIC INTRODUCTION AND STORY — REPLACE WITH VERIFIED HISTORY AND VALUES]
            </p>
            <p className="mt-4 text-base font-semibold leading-relaxed text-[#06243B]/70">
              [ADD ADDITIONAL PARAGRAPH ABOUT PARENT COLLABORATION, APPROACH, OR STUDIO SPACE]
            </p>
            <div className="mt-8">
              <StudioButton to="/services" variant="primary" showArrow>
                Explore Services
              </StudioButton>
            </div>
          </div>

          <div
            data-reveal="left"
            className="grid gap-5 sm:grid-cols-2 lg:col-span-7"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-[34px] bg-[#DCEFD2] shadow-studio">
              <SafeImage
                src={BRAND_ASSETS.occupational}
                alt="Child engaging in wooden fine-motor stacking play"
                className="h-full w-full object-cover object-top"
                fallbackBg="#DCEFD2"
              />
            </div>
            <div className="flex flex-col gap-5 sm:pt-10">
              <div className="aspect-[4/3] overflow-hidden rounded-[34px] bg-[#DCF0FA] shadow-studio">
                <SafeImage
                  src={BRAND_ASSETS.speech}
                  alt="Therapist interacting warmly with a young child over picture cards"
                  className="h-full w-full object-cover object-top"
                  fallbackBg="#DCF0FA"
                />
              </div>
              <div className="rounded-[34px] bg-[#FFE0DA] p-7">
                <FloatingFlower
                  className="mb-3 h-12 w-12"
                  petalColor="#FF806B"
                  centerColor="#F8D94A"
                />
                <h3 className="font-display text-2xl font-semibold text-[#06243B]">
                  [BRAND STORY HIGHLIGHT]
                </h3>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-[#06243B]/72">
                  [ADD SHORT EDITABLE NOTE ABOUT THE STUDIO ENVIRONMENT]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Strict Placeholders — No Invented Names) */}
      <section className="bg-[#F9F3E3] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div
            data-reveal="up"
            className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div className="max-w-xl">
              <h2 className="font-display text-4xl font-semibold leading-[1.05] text-[#06243B] sm:text-5xl">
                Team profiles.
              </h2>
              <p className="mt-3 text-base font-semibold text-[#06243B]/72">
                Editable portrait slots ready for real therapist photographs, names, and credentials.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_PLACEHOLDERS.map((member, idx) => (
              <article
                key={member.id}
                data-reveal="up"
                data-reveal-delay={String(idx * 0.06)}
                className="flex flex-col overflow-hidden rounded-[34px] bg-[#FFFDF6] p-4 shadow-[0_14px_34px_-24px_rgba(6,36,59,0.2)]"
              >
                <div
                  className="flex aspect-[4/4.2] flex-col items-center justify-center gap-3 rounded-[26px] p-6 text-center"
                  style={{ backgroundColor: member.bg }}
                >
                  <FeatureMotif motif={member.motif} className="h-20 w-20" />
                  <span className="text-xs font-bold text-[#06243B]/55">
                    [PORTRAIT PLACEHOLDER]
                  </span>
                </div>
                <div className="px-2 pb-3 pt-5">
                  <h3 className="font-display text-xl font-semibold text-[#06243B]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold text-[#06243B]/65">
                    {member.title}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#06243B]/55">
                    {member.qualifications}
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-[#06243B]/72">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Photos Strip */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div data-reveal="up" className="grid gap-5 md:grid-cols-3">
          <div className="aspect-[4/3] overflow-hidden rounded-[32px] bg-[#FDF2B8]">
            <SafeImage
              src={BRAND_ASSETS.heroRoom}
              alt="Child balancing on stepping boards with friendly support"
              className="h-full w-full object-cover"
              fallbackBg="#FDF2B8"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[32px] bg-[#FFE0DA]">
            <SafeImage
              src={BRAND_ASSETS.behavioural}
              alt="Therapist and child building wooden block structures"
              className="h-full w-full object-cover object-top"
              fallbackBg="#FFE0DA"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[32px] bg-[#E9E3FA]">
            <SafeImage
              src={BRAND_ASSETS.creativePlay}
              alt="Child painting playful shapes at wooden studio table"
              className="h-full w-full object-cover"
              fallbackBg="#E9E3FA"
            />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
