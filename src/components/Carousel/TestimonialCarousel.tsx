import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { HOME_CONTENT } from '../../data/site';

export function TestimonialCarousel() {
  const items = HOME_CONTENT.testimonials;
  const [index, setIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
  };

  const current = items[index];

  return (
    <div
      className="select-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      data-cursor="DRAG"
    >
      <div className="relative overflow-hidden rounded-[40px] bg-[#FFFDF6] p-8 shadow-studio border border-[#06243B]/8 sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-35 transition-colors duration-500"
          style={{ backgroundColor: current.accent }}
        />

        <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Quote
              className="h-10 w-10 text-[#06243B]/25"
              aria-hidden="true"
              strokeWidth={2}
            />
            <blockquote className="font-display mt-5 text-3xl font-semibold leading-tight text-[#06243B] sm:text-4xl lg:text-5xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-[#06243B]">
              <span>{current.author}</span>
              <span aria-hidden="true" className="text-[#06243B]/35">
                ·
              </span>
              <span className="font-semibold text-[#06243B]/65">
                {current.meta}
              </span>
            </div>
            <p className="mt-3 text-xs font-semibold text-[#06243B]/50">
              Placeholder slots shown for layout demonstration — replace with verified parent feedback before launch.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="mr-2 flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`View testimonial placeholder ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-[#06243B]' : 'w-2.5 bg-[#06243B]/20 hover:bg-[#06243B]/45'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial placeholder"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#06243B]/15 text-[#06243B] transition-colors hover:border-[#06243B] hover:bg-[#06243B] hover:text-[#FFFDF6]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial placeholder"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#06243B] text-[#FFFDF6] transition-colors hover:bg-[#FF806B] hover:text-[#06243B]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
