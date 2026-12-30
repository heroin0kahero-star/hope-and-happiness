import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const LOGO_VIDEO_SRC = '/assets/aistudio/hope-happiness-logo-animation_35178fe9.mp4';

const IntroReadyContext = createContext<boolean>(true);

export function useIntroReady(): boolean {
  return useContext(IntroReadyContext);
}

/**
 * Full-screen video logo intro played once on every fresh page load / refresh.
 * Uses the exact supplied MP4 animation seamlessly matched to #00182B background,
 * then parts upward via a smooth curved clip-path reveal into the live site.
 */
export function LogoIntroProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [showOverlay, setShowOverlay] = useState<boolean>(() => !reducedMotion);
  const [introReady, setIntroReady] = useState<boolean>(() => reducedMotion);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitingRef = useRef(false);
  const prevOverflowRef = useRef('');

  const startExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    const overlay = overlayRef.current;
    const video = videoRef.current;

    if (!overlay) {
      document.body.style.overflow = prevOverflowRef.current;
      setIntroReady(true);
      setShowOverlay(false);
      return;
    }

    // Begin hero animation right as the curtain starts lifting
    setIntroReady(true);
    document.body.style.overflow = prevOverflowRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setShowOverlay(false);
      },
    });

    if (video) {
      tl.to(
        video,
        {
          opacity: 0,
          scale: 1.03,
          duration: 0.32,
          ease: 'power2.in',
        },
        0
      );
    }

    tl.to(
      overlay,
      {
        clipPath: 'inset(0% 0% 100% 0% round 0px 0px 56px 56px)',
        duration: 0.65,
        ease: 'expo.inOut',
      },
      0.08
    );
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setShowOverlay(false);
      setIntroReady(true);
      return;
    }

    exitingRef.current = false;
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Gracefully reveal site if autoplay is blocked by browser policy
          startExit();
        });
      }
    }

    // Safety fallback slightly longer than the 5.0s video duration
    const safety = window.setTimeout(startExit, 6800);

    return () => {
      window.clearTimeout(safety);
      document.body.style.overflow = prevOverflowRef.current;
    };
  }, [reducedMotion, startExit]);

  return (
    <IntroReadyContext.Provider value={introReady}>
      {children}
      {showOverlay && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Hope & Happiness logo animation"
          className="fixed inset-0 z-[180] flex items-center justify-center overflow-hidden bg-[#00182B]"
          style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        >
          <video
            ref={videoRef}
            src={LOGO_VIDEO_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={startExit}
            onError={startExit}
            className="h-full w-full max-w-[1440px] object-contain"
          />

          <button
            type="button"
            onClick={startExit}
            className="absolute bottom-6 right-6 z-10 min-h-[40px] rounded-full border border-[#FFFDF6]/20 bg-[#00182B]/70 px-4 py-2 text-xs font-bold tracking-[0.06em] text-[#FFFDF6]/80 backdrop-blur-sm transition-colors hover:border-[#F8D94A] hover:text-[#F8D94A]"
          >
            Skip intro
          </button>
        </div>
      )}
    </IntroReadyContext.Provider>
  );
}
