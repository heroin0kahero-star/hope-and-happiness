import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../Navigation/Navbar';
import { Footer } from '../Footer/Footer';
import { CustomCursor017 } from '../CustomCursor/CustomCursor017';
import { initScrollReveals } from '../../animations/scrollAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function AppLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const cleanup = initScrollReveals(mainRef.current, reducedMotion);
    return cleanup;
  }, [pathname, reducedMotion]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF6] text-[#06243B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#06243B] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#FFFDF6]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" ref={mainRef} className="flex-1">
        {children}
      </main>
      <Footer />
      <CustomCursor017 />
    </div>
  );
}
