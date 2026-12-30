import { BRAND_ASSETS } from './site';

export type GalleryCategory =
  | 'All'
  | 'Studio Spaces'
  | 'Therapy Sessions'
  | 'Play & Materials'
  | 'Illustrations';

export type GalleryArtVariant = 'rings' | 'cards' | 'blocks' | 'arch' | 'waves';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspectClass: string;
  colSpanClass: string;
  bgHex: string;
  src?: string;
  alt: string;
  artVariant?: GalleryArtVariant;
  featuredOnHome?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Studio Spaces',
  'Therapy Sessions',
  'Play & Materials',
  'Illustrations',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sensory Balance Room',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Studio Spaces',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-2',
    bgHex: '#FDF2B8',
    src: BRAND_ASSETS.sensoryWide,
    alt: 'Wide view of a warm sunlit paediatric sensory play room with rainbow wooden arches and stepping stones',
    featuredOnHome: true,
  },
  {
    id: 'gal-2',
    title: 'Fine-Motor Play Corner',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Therapy Sessions',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-1',
    bgHex: '#DCEFD2',
    src: BRAND_ASSETS.occupational,
    alt: 'Child threading colourful wooden rings at a sunlit pale oak table',
    featuredOnHome: true,
  },
  {
    id: 'gal-3',
    title: 'Creative Expression Table',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Play & Materials',
    aspectClass: 'aspect-square',
    colSpanClass: 'md:col-span-1',
    bgHex: '#FFE0DA',
    src: BRAND_ASSETS.creativePlay,
    alt: 'Child painting playful shapes with wooden brushes and colourful paper cutouts',
    featuredOnHome: true,
  },
  {
    id: 'gal-4',
    title: 'Sound Waves Study',
    caption: '[ADD ILLUSTRATION CAPTION — EDITABLE ARTWORK]',
    category: 'Illustrations',
    aspectClass: 'aspect-square',
    colSpanClass: 'md:col-span-1',
    bgHex: '#DCF0FA',
    alt: 'Playful geometric illustration showing pastel sound waves, stars, and clouds',
    artVariant: 'waves',
    featuredOnHome: true,
  },
  {
    id: 'gal-5',
    title: 'Guided Movement Session',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Therapy Sessions',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-2',
    bgHex: '#E9E3FA',
    src: BRAND_ASSETS.heroRoom,
    alt: 'Child walking across wooden balance planks supported by a smiling therapist',
    featuredOnHome: true,
  },
  {
    id: 'gal-6',
    title: 'Picture Card Dialogue',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Therapy Sessions',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-1',
    bgHex: '#DCF0FA',
    src: BRAND_ASSETS.speech,
    alt: 'Friendly therapist sharing picture cards and wooden sound toys with a young child',
  },
  {
    id: 'gal-7',
    title: 'Block Bridge Play',
    caption: '[ADD GALLERY CAPTION — ILLUSTRATIVE MOCKUP IMAGE]',
    category: 'Therapy Sessions',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-1',
    bgHex: '#FFE0DA',
    src: BRAND_ASSETS.behavioural,
    alt: 'Therapist and child building a colourful wooden block bridge together on a woven rug',
  },
  {
    id: 'gal-8',
    title: 'Tactile Arches Study',
    caption: '[ADD ILLUSTRATION CAPTION — EDITABLE ARTWORK]',
    category: 'Illustrations',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'md:col-span-1',
    bgHex: '#FDF2B8',
    alt: 'Layered geometric arches in sunshine yellow, fresh green, coral, and sky blue',
    artVariant: 'arch',
  },
  {
    id: 'gal-9',
    title: 'Wooden Rings Study',
    caption: '[ADD ILLUSTRATION CAPTION — EDITABLE ARTWORK]',
    category: 'Illustrations',
    aspectClass: 'aspect-square',
    colSpanClass: 'md:col-span-1',
    bgHex: '#DCEFD2',
    alt: 'Abstract editorial composition of playful wooden rings and botanical shapes',
    artVariant: 'rings',
  },
  {
    id: 'gal-10',
    title: 'Story Cards Motif',
    caption: '[ADD ILLUSTRATION CAPTION — EDITABLE ARTWORK]',
    category: 'Play & Materials',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'md:col-span-2',
    bgHex: '#E9E3FA',
    alt: 'Colourful illustrated card motifs designed for paediatric play spaces',
    artVariant: 'cards',
  },
];
