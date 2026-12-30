import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { BRAND_ASSETS, SITE_INFO } from '../../data/site';
import { SERVICES } from '../../data/services';
import { StudioButton } from '../Buttons/StudioButton';
import { PlayfulStar } from '../Illustrations/StudioArt';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Navbar() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    if (!reducedMotion && drawerRef.current) {
      const links = drawerRef.current.querySelectorAll('[data-mobile-nav-item]');
      gsap.fromTo(
        links,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, reducedMotion]);

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 rounded-full px-3.5 py-2 transition-all duration-300 sm:gap-8 sm:px-5 sm:py-2.5 ${
            scrolled
              ? 'bg-[#FFFDF6]/95 shadow-nav border border-[#06243B]/10 backdrop-blur-md'
              : 'bg-[#FFFDF6]/88 border border-[#06243B]/8 shadow-[0_10px_30px_-18px_rgba(6,36,59,0.2)] backdrop-blur-sm'
          }`}
        >
          {/* Zone 1: Brand lockup with preserved circular logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pr-2 focus-visible:outline-offset-4"
            aria-label={`${SITE_INFO.name} — Home`}
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="Hope & Happiness Pediatric Therapy Centre logo"
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#06243B]/10 sm:h-10 sm:w-10"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-[#06243B] sm:text-xl">
              Hope &amp; Happiness
            </span>
          </Link>

          {/* Zone 2: Clean single-line typography nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#06243B]'
                      : 'text-[#06243B]/72 hover:text-[#06243B]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-[3px] origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active
                        ? 'scale-x-100 bg-[#FF806B]'
                        : 'scale-x-0 bg-[#F8D94A] group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <StudioButton
              to="/contact"
              variant="primary"
              cursorLabel="BOOK"
              className="hidden min-h-[40px] px-5 py-2 text-[13px] lg:inline-flex"
            >
              Book a Session
            </StudioButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-transform duration-200 active:scale-95 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[#06243B] px-6 pb-8 pt-6 text-[#FFFDF6] lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 whitespace-nowrap"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="Hope & Happiness Pediatric Therapy Centre logo"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FFFDF6]/25"
              />
              <span className="font-display text-xl font-semibold text-[#FFFDF6]">
                Hope &amp; Happiness
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF6] text-[#06243B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="my-10 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-mobile-nav-item
                  onClick={() => setMenuOpen(false)}
                  className={`font-display flex items-center justify-between py-2 text-4xl font-semibold tracking-tight transition-colors sm:text-5xl ${
                    active ? 'text-[#F8D94A]' : 'text-[#FFFDF6] hover:text-[#8CCCEB]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <PlayfulStar className="h-7 w-7" color="#FF806B" />}
                </Link>
              );
            })}
          </nav>

          <div data-mobile-nav-item className="space-y-5 border-t border-[#FFFDF6]/15 pt-6">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#FFFDF6]/80">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  to={svc.route}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#F8D94A]"
                >
                  {svc.title}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <StudioButton
                to="/contact"
                variant="sunshine"
                showArrow
                onClick={() => setMenuOpen(false)}
                className="w-full sm:w-auto"
              >
                Book a Session
              </StudioButton>
              <p className="text-xs text-[#FFFDF6]/65">
                {SITE_INFO.locationReference} · @{SITE_INFO.instagramHandle}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
