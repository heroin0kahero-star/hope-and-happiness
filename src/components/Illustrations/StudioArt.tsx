import { useState } from 'react';
import type { GalleryArtVariant } from '../../data/gallery';

export function PlayfulStar({
  className = '',
  color = '#F8D94A',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 4C34.5 21 43 29.5 60 32C43 34.5 34.5 43 32 60C29.5 43 21 34.5 4 32C21 29.5 29.5 21 32 4Z"
        fill={color}
      />
    </svg>
  );
}

export function FloatingFlower({
  className = '',
  petalColor = '#FF806B',
  centerColor = '#F8D94A',
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <circle cx="40" cy="20" r="14" fill={petalColor} />
      <circle cx="59" cy="34" r="14" fill={petalColor} />
      <circle cx="52" cy="56" r="14" fill={petalColor} />
      <circle cx="28" cy="56" r="14" fill={petalColor} />
      <circle cx="21" cy="34" r="14" fill={petalColor} />
      <circle cx="40" cy="40" r="12" fill={centerColor} />
    </svg>
  );
}

export function SoftCloud({
  className = '',
  color = '#8CCCEB',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 120 68" fill="none" aria-hidden="true" className={className}>
      <path
        d="M28 60H92C104 60 113 51 113 39C113 28 105 19 94 18C90 8 80 2 68 2C55 2 44 10 40 22C38 21 35 21 32 21C18 21 7 32 7 45C7 54 16 60 28 60Z"
        fill={color}
      />
    </svg>
  );
}

export function RainbowArch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 100" fill="none" aria-hidden="true" className={className}>
      <path d="M14 96C14 54.026 48.026 20 90 20C131.974 20 166 54.026 166 96" stroke="#FF806B" strokeWidth="18" strokeLinecap="round" />
      <path d="M36 96C36 66.176 60.176 42 90 42C119.824 42 144 66.176 144 96" stroke="#F8D94A" strokeWidth="16" strokeLinecap="round" />
      <path d="M58 96C58 78.327 72.327 64 90 64C107.673 64 122 78.327 122 96" stroke="#77B85A" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

export function HandDrawnLoop({
  className = '',
  color = '#06243B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 160 56" fill="none" aria-hidden="true" className={className}>
      <path
        data-draw-path
        d="M6 42C36 10 66 50 96 22C118 2 138 14 154 28"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WavyDivider({
  fill = '#06243B',
  className = '',
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 md:h-[74px]"
      >
        <path
          d="M0,48 C180,92 360,8 540,42 C720,76 900,14 1080,48 C1260,82 1380,26 1440,36 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function FeatureMotif({
  motif,
  className = 'h-16 w-16',
}: {
  motif: 'sun' | 'leaf' | 'cloud' | 'flower' | 'star';
  className?: string;
}) {
  switch (motif) {
    case 'sun':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="19" fill="#F8D94A" />
          <g stroke="#06243B" strokeWidth="3" strokeLinecap="round">
            <line x1="40" y1="8" x2="40" y2="15" />
            <line x1="40" y1="65" x2="40" y2="72" />
            <line x1="8" y1="40" x2="15" y2="40" />
            <line x1="65" y1="40" x2="72" y2="40" />
            <line x1="17" y1="17" x2="22" y2="22" />
            <line x1="58" y1="58" x2="63" y2="63" />
            <line x1="63" y1="17" x2="58" y2="22" />
            <line x1="22" y1="58" x2="17" y2="63" />
          </g>
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M16 64C16 32 38 14 66 14C66 42 48 64 16 64Z"
            fill="#77B85A"
          />
          <path
            d="M20 60C34 46 46 34 62 18"
            stroke="#06243B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 88 64" fill="none" aria-hidden="true" className={className}>
          <path
            d="M20 52H68C76.8 52 84 44.8 84 36C84 27.6 77.6 20.8 69.4 20C66 11.4 57.6 6 48 6C37.2 6 28 13.6 25.2 24C23.6 23.6 21.8 23.4 20 23.4C11.2 23.4 4 30.6 4 39.4C4 46.4 11.2 52 20 52Z"
            fill="#8CCCEB"
          />
          <path
            d="M24 38C28 42 36 42 40 38"
            stroke="#06243B"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'flower':
      return <FloatingFlower className={className} petalColor="#FF806B" centerColor="#F8D94A" />;
    case 'star':
      return <PlayfulStar className={className} color="#B9A9E8" />;
  }
}

/**
 * Editorial inline SVG artworks used across secondary gallery items, resources, and service highlights.
 */
export function StudioIllustration({
  variant,
  className = '',
}: {
  variant: GalleryArtVariant;
  className?: string;
}) {
  if (variant === 'rings') {
    return (
      <svg viewBox="0 0 400 400" fill="none" className={`h-full w-full ${className}`} aria-hidden="true">
        <rect width="400" height="400" fill="#FFF5CC" />
        <circle cx="96" cy="94" r="54" fill="#DCEFD2" />
        <circle cx="322" cy="312" r="68" fill="#FFE0DA" />
        <rect x="176" y="74" width="48" height="236" rx="24" fill="#06243B" />
        <rect x="114" y="294" width="172" height="32" rx="16" fill="#06243B" />
        <rect x="108" y="246" width="184" height="40" rx="20" fill="#FF806B" />
        <rect x="122" y="198" width="156" height="40" rx="20" fill="#F8D94A" />
        <rect x="138" y="150" width="124" height="40" rx="20" fill="#77B85A" />
        <rect x="154" y="102" width="92" height="40" rx="20" fill="#8CCCEB" />
        <path d="M300 84C304 98 310 104 324 108C310 112 304 118 300 132C296 118 290 112 276 108C290 104 296 98 300 84Z" fill="#B9A9E8" />
        <circle cx="72" cy="272" r="16" fill="#8CCCEB" />
      </svg>
    );
  }
  if (variant === 'waves') {
    return (
      <svg viewBox="0 0 400 400" fill="none" className={`h-full w-full ${className}`} aria-hidden="true">
        <rect width="400" height="400" fill="#DCF0FA" />
        <circle cx="200" cy="200" r="142" fill="#FFFDF6" fillOpacity="0.65" />
        <path d="M40 218C88 158 140 278 192 204C244 130 296 254 360 180" stroke="#06243B" strokeWidth="10" strokeLinecap="round" />
        <path d="M40 162C96 112 146 218 202 150C258 82 306 196 360 128" stroke="#8CCCEB" strokeWidth="14" strokeLinecap="round" />
        <path d="M40 274C96 226 150 322 204 258C258 194 310 300 360 238" stroke="#B9A9E8" strokeWidth="14" strokeLinecap="round" />
        <circle cx="110" cy="112" r="24" fill="#F8D94A" />
        <circle cx="294" cy="296" r="28" fill="#FF806B" />
        <path d="M312 68C316 82 322 88 336 92C322 96 316 102 312 116C308 102 302 96 288 92C302 88 308 82 312 68Z" fill="#77B85A" />
      </svg>
    );
  }
  if (variant === 'blocks') {
    return (
      <svg viewBox="0 0 400 400" fill="none" className={`h-full w-full ${className}`} aria-hidden="true">
        <rect width="400" height="400" fill="#FFE6E0" />
        <circle cx="322" cy="94" r="56" fill="#FDF2B8" />
        <rect x="66" y="256" width="128" height="72" rx="18" fill="#06243B" />
        <rect x="206" y="256" width="128" height="72" rx="18" fill="#FF806B" />
        <rect x="110" y="176" width="180" height="72" rx="18" fill="#F8D94A" />
        <path d="M138 176C138 134 166 104 200 104C234 104 262 134 262 176H138Z" fill="#8CCCEB" />
        <circle cx="200" cy="148" r="20" fill="#FFFDF6" />
        <path d="M84 128L108 164H60L84 128Z" fill="#77B85A" />
        <path d="M312 184C316 196 322 202 334 206C322 210 316 216 312 228C308 216 302 210 290 206C302 202 308 196 312 184Z" fill="#B9A9E8" />
      </svg>
    );
  }
  if (variant === 'arch') {
    return (
      <svg viewBox="0 0 480 360" fill="none" className={`h-full w-full ${className}`} aria-hidden="true">
        <rect width="480" height="360" fill="#FDF2B8" />
        <path d="M60 324C60 204 140 120 240 120C340 120 420 204 420 324" stroke="#FF806B" strokeWidth="36" strokeLinecap="round" />
        <path d="M112 324C112 238 168 172 240 172C312 172 368 238 368 324" stroke="#77B85A" strokeWidth="32" strokeLinecap="round" />
        <path d="M162 324C162 270 196 224 240 224C284 224 318 270 318 324" stroke="#8CCCEB" strokeWidth="28" strokeLinecap="round" />
        <circle cx="96" cy="84" r="28" fill="#B9A9E8" />
        <path d="M388 54C392 70 400 78 416 82C400 86 392 94 388 110C384 94 376 86 360 82C376 78 384 70 388 54Z" fill="#06243B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 360" fill="none" className={`h-full w-full ${className}`} aria-hidden="true">
      <rect width="480" height="360" fill="#E9E3FA" />
      <rect x="44" y="64" width="160" height="214" rx="28" transform="rotate(-6 44 64)" fill="#FFFDF6" />
      <circle cx="118" cy="144" r="38" fill="#F8D94A" />
      <rect x="86" y="198" width="76" height="14" rx="7" transform="rotate(-6 86 198)" fill="#06243B" />
      <rect x="242" y="82" width="180" height="218" rx="28" transform="rotate(5 242 82)" fill="#06243B" />
      <path d="M294 176C294 146 314 128 338 128C362 128 382 146 382 176C382 208 338 228 338 228C338 228 294 208 294 176Z" fill="#FF806B" />
      <circle cx="240" cy="70" r="24" fill="#77B85A" />
      <circle cx="184" cy="296" r="18" fill="#8CCCEB" />
    </svg>
  );
}

/**
 * Resilient image component adhering to Zero-Broken-Image Policy.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackBg = '#F9F3E3',
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackBg?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
        style={{ backgroundColor: fallbackBg }}
      >
        <PlayfulStar className="h-10 w-10" color="#F8D94A" />
        <span className="max-w-xs text-sm font-semibold text-[#06243B]/70">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
