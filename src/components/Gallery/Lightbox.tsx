import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import gsap from 'gsap';
import { SafeImage, StudioIllustration } from '../Illustrations/StudioArt';
import type { GalleryArtVariant } from '../../data/gallery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface LightboxEntry {
  id: string;
  title: string;
  caption: string;
  category?: string;
  src?: string;
  alt: string;
  artVariant?: GalleryArtVariant;
  bgHex?: string;
}

interface LightboxProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, isOpen, items.length, onClose, onNavigate]);

  useEffect(() => {
    if (!isOpen || reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [activeIndex, isOpen, reducedMotion]);

  if (!isOpen || !item || activeIndex === null) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) {
        onNavigate((activeIndex + 1) % items.length);
      } else {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${item.title}`}
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#06243B]/94 p-4 text-[#FFFDF6] backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs font-bold text-[#FFFDF6]/75 tabular-nums sm:text-sm">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          {item.category && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF6] text-[#06243B] transition-transform hover:scale-105"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main frame */}
      <div
        className="relative mx-auto flex w-full max-w-[1160px] flex-1 items-center justify-center py-6"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFDF6]/14 text-[#FFFDF6] backdrop-blur-sm transition-colors hover:bg-[#F8D94A] hover:text-[#06243B]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <div
          ref={stageRef}
          className="mx-14 max-h-[68vh] w-full max-w-[820px] overflow-hidden rounded-[32px] shadow-2xl sm:mx-20"
          style={{ backgroundColor: item.bgHex ?? '#FFFDF6' }}
        >
          {item.src ? (
            <SafeImage
              src={item.src}
              alt={item.alt}
              className="max-h-[68vh] w-full object-contain bg-[#06243B]/20"
              fallbackBg={item.bgHex}
            />
          ) : item.artVariant ? (
            <div className="aspect-[4/3] w-full">
              <StudioIllustration variant={item.artVariant} />
            </div>
          ) : null}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFDF6]/14 text-[#FFFDF6] backdrop-blur-sm transition-colors hover:bg-[#F8D94A] hover:text-[#06243B]"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div
        className="mx-auto flex w-full max-w-[820px] flex-col items-center gap-1 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-xl font-semibold sm:text-2xl">{item.title}</h3>
        <p className="text-sm text-[#FFFDF6]/72">{item.caption}</p>
      </div>
    </div>
  );
}
