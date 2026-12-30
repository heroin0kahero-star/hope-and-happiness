import { Instagram, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import { SERVICES } from '../../data/services';
import { BRAND_ASSETS, SITE_INFO } from '../../data/site';
import {
  FloatingFlower,
  PlayfulStar,
  WavyDivider,
} from '../Illustrations/StudioArt';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="relative mt-auto">
      <WavyDivider fill="#06243B" />
      <footer className="studio-dots-light relative overflow-hidden bg-[#06243B] pb-10 pt-14 text-[#FFFDF6]">
        {/* Decorative studio SVG accents */}
        <FloatingFlower
          className="animate-float-slow pointer-events-none absolute -right-10 -top-6 h-32 w-32 opacity-25"
          petalColor="#FF806B"
          centerColor="#F8D94A"
        />
        <PlayfulStar
          className="animate-float pointer-events-none absolute bottom-16 left-8 hidden h-12 w-12 opacity-60 lg:block"
          color="#F8D94A"
        />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3.5">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Hope & Happiness Pediatric Therapy Centre logo"
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-[#FFFDF6]/20"
                />
                <div>
                  <p className="font-display text-2xl font-semibold leading-tight text-[#FFFDF6]">
                    Hope &amp; Happiness
                  </p>
                  <p className="text-sm font-semibold text-[#8CCCEB]">
                    Paediatric Therapy Centre
                  </p>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FFFDF6]/75">
                {SITE_INFO.locationReference}
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#FFFDF6]/55">
                {SITE_INFO.mockupNotice}
              </p>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#FFFDF6]/10 px-5 py-2.5 text-sm font-bold text-[#FFFDF6] transition-colors hover:bg-[#F8D94A] hover:text-[#06243B]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@{SITE_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Navigation links */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-lg font-semibold text-[#F8D94A]">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#FFFDF6]/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex py-0.5 transition-colors hover:text-[#F8D94A]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service links */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-lg font-semibold text-[#77B85A]">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#FFFDF6]/80">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={service.route}
                      className="inline-flex py-0.5 transition-colors hover:text-[#8CCCEB]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact placeholders */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-lg font-semibold text-[#FF806B]">
                Contact
              </h2>
              <dl className="mt-4 space-y-3 text-sm text-[#FFFDF6]/80">
                <div>
                  <dt className="text-xs font-bold text-[#FFFDF6]/50">Address</dt>
                  <dd className="mt-0.5">{SITE_INFO.contactPlaceholders.address}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-[#FFFDF6]/50">Phone</dt>
                  <dd className="mt-0.5">{SITE_INFO.contactPlaceholders.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-[#FFFDF6]/50">Email</dt>
                  <dd className="mt-0.5">{SITE_INFO.contactPlaceholders.email}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-[#FFFDF6]/50">Hours</dt>
                  <dd className="mt-0.5">{SITE_INFO.contactPlaceholders.hours}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#FFFDF6]/14 pt-6 text-xs text-[#FFFDF6]/60 sm:flex-row sm:items-center">
            <p>
              © {year} {SITE_INFO.name}. Website mockup preview.
            </p>
            <div className="flex items-center gap-3">
              <span>{SITE_INFO.locationReference}</span>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#FFFDF6]/30 underline-offset-4 hover:text-[#F8D94A]"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
