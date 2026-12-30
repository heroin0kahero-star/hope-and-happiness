import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { SharedProgressiveBlurEngine } from '../../animations/progressiveBlur';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface ProgressiveBlurContextValue {
  webglReady: boolean;
  register: (
    id: string,
    el: HTMLElement,
    src: string,
    borderRadius?: number,
    strength?: number
  ) => void;
  unregister: (id: string) => void;
}

const ProgressiveBlurContext = createContext<ProgressiveBlurContextValue>({
  webglReady: false,
  register: () => {},
  unregister: () => {},
});

export function ProgressiveBlurProvider({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<SharedProgressiveBlurEngine | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (reducedMotion || !isDesktop || !canvasRef.current) {
      setWebglReady(false);
      return;
    }

    const engine = new SharedProgressiveBlurEngine();
    const ok = engine.init(canvasRef.current);
    engineRef.current = ok ? engine : null;
    setWebglReady(ok);

    return () => {
      engine.destroy();
      engineRef.current = null;
      setWebglReady(false);
    };
  }, [isDesktop, reducedMotion]);

  const value = useMemo<ProgressiveBlurContextValue>(
    () => ({
      webglReady,
      register: (id, el, src, borderRadius = 32, strength = 1) => {
        engineRef.current?.register(id, el, src, borderRadius, strength);
      },
      unregister: (id) => {
        engineRef.current?.unregister(id);
      },
    }),
    [webglReady]
  );

  return (
    <ProgressiveBlurContext.Provider value={value}>
      {children}
      {/* Single shared WebGL overlay canvas — disabled automatically on mobile/reduced-motion */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[8] hidden h-full w-full lg:block"
      />
    </ProgressiveBlurContext.Provider>
  );
}

interface ProgressiveBlurImageProps {
  id: string;
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  borderRadius?: number;
  strength?: number;
  loading?: 'eager' | 'lazy';
}

/**
 * Editorial image wrapper opting into the shared OGL WebGL Progressive Blur canvas on desktop
 * while automatically using crisp native imagery + CSS fallback on mobile/reduced-motion.
 */
export function ProgressiveBlurImage({
  id,
  src,
  alt,
  className = '',
  imgClassName = '',
  borderRadius = 32,
  strength = 1,
  loading = 'lazy',
}: ProgressiveBlurImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { webglReady, register, unregister } = useContext(ProgressiveBlurContext);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!webglReady || !el || failed) return;
    register(id, el, src, borderRadius, strength);
    return () => unregister(id);
  }, [borderRadius, failed, id, register, src, strength, unregister, webglReady]);

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius }}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-[#F9F3E3] p-6 text-center text-sm font-semibold text-[#06243B]/60">
          {alt}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`prog-blur-fallback h-full w-full object-cover ${
            webglReady ? 'opacity-100' : ''
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
