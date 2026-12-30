import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface TransitionPayload {
  src: string;
  alt: string;
  rect: DOMRect;
  borderRadius: number;
  bgHex?: string;
  targetRoute: string;
}

interface ImageToContentContextValue {
  navigateWithImage: (
    to: string,
    sourceEl: HTMLElement | null,
    meta: { src: string; alt: string; borderRadius?: number; bgHex?: string }
  ) => void;
  registerHeroTarget: (route: string, el: HTMLElement | null) => void;
  isTransitioning: boolean;
}

const ImageToContentContext = createContext<ImageToContentContextValue>({
  navigateWithImage: () => {},
  registerHeroTarget: () => {},
  isTransitioning: false,
});

export function useImageToContent() {
  return useContext(ImageToContentContext);
}

/**
 * Shared-element Image-to-Content transition coordinator inspired by Codrops ImageToContent.
 * Captures the source thumbnail geometry and smoothly interpolates a floating clone into the
 * destination page's hero frame while supporting direct URLs and back/forward navigation.
 */
export function ImageToContentProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  const [activePayload, setActivePayload] = useState<TransitionPayload | null>(null);
  const cloneRef = useRef<HTMLDivElement | null>(null);
  const heroTargetsRef = useRef<Map<string, HTMLElement>>(new Map());
  const safetyTimerRef = useRef<number | null>(null);

  const registerHeroTarget = useCallback((route: string, el: HTMLElement | null) => {
    if (el) {
      heroTargetsRef.current.set(route, el);
    } else {
      heroTargetsRef.current.delete(route);
    }
  }, []);

  const clearTransition = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    setActivePayload(null);
  }, []);

  const navigateWithImage = useCallback(
    (
      to: string,
      sourceEl: HTMLElement | null,
      meta: { src: string; alt: string; borderRadius?: number; bgHex?: string }
    ) => {
      if (reducedMotion || !sourceEl) {
        navigate(to);
        return;
      }

      const rect = sourceEl.getBoundingClientRect();
      const borderRadius = meta.borderRadius ?? 28;

      setActivePayload({
        src: meta.src,
        alt: meta.alt,
        rect,
        borderRadius,
        bgHex: meta.bgHex,
        targetRoute: to,
      });

      navigate(to);

      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
      }
      safetyTimerRef.current = window.setTimeout(clearTransition, 1500);
    },
    [clearTransition, navigate, reducedMotion]
  );

  // Execute the morph once the destination route mounts its hero target
  useEffect(() => {
    if (!activePayload || location.pathname !== activePayload.targetRoute) return;

    const clone = cloneRef.current;
    if (!clone) return;

    let attempts = 0;
    let raf = 0;

    const tryAnimate = () => {
      const targetEl = heroTargetsRef.current.get(activePayload.targetRoute);
      if (!targetEl && attempts < 14) {
        attempts += 1;
        raf = requestAnimationFrame(tryAnimate);
        return;
      }

      if (!targetEl) {
        gsap.to(clone, {
          opacity: 0,
          scale: 1.04,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: clearTransition,
        });
        return;
      }

      const destRect = targetEl.getBoundingClientRect();
      const destRadius = parseFloat(window.getComputedStyle(targetEl).borderRadius) || 32;

      gsap.set(targetEl, { opacity: 0.01 });

      gsap.fromTo(
        clone,
        {
          left: activePayload.rect.left,
          top: activePayload.rect.top,
          width: activePayload.rect.width,
          height: activePayload.rect.height,
          borderRadius: activePayload.borderRadius,
          opacity: 1,
        },
        {
          left: destRect.left,
          top: destRect.top,
          width: destRect.width,
          height: destRect.height,
          borderRadius: destRadius,
          duration: 0.78,
          ease: 'expo.inOut',
          onComplete: () => {
            gsap.set(targetEl, { opacity: 1 });
            gsap.to(clone, {
              opacity: 0,
              duration: 0.22,
              ease: 'power1.out',
              onComplete: clearTransition,
            });
          },
        }
      );
    };

    raf = requestAnimationFrame(tryAnimate);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [activePayload, clearTransition, location.pathname]);

  useEffect(() => {
    return () => {
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      navigateWithImage,
      registerHeroTarget,
      isTransitioning: Boolean(activePayload),
    }),
    [activePayload, navigateWithImage, registerHeroTarget]
  );

  return (
    <ImageToContentContext.Provider value={value}>
      {children}
      {activePayload && (
        <div
          ref={cloneRef}
          aria-hidden="true"
          className="pointer-events-none fixed z-[110] overflow-hidden shadow-2xl"
          style={{
            left: activePayload.rect.left,
            top: activePayload.rect.top,
            width: activePayload.rect.width,
            height: activePayload.rect.height,
            borderRadius: activePayload.borderRadius,
            backgroundColor: activePayload.bgHex ?? '#FFFDF6',
          }}
        >
          <img
            src={activePayload.src}
            alt=""
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </ImageToContentContext.Provider>
  );
}
