import { BRAND_ASSETS } from './site';

export type ServiceSlug =
  | 'occupational-therapy'
  | 'speech-therapy'
  | 'behavioural-therapy';

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: ServiceSlug;
  route: string;
  index: string;
  title: string;
  shortTitle: string;
  image: string;
  imageAlt: string;
  accentBg: string;
  surfaceTint: string;
  accentHex: string;
  secondaryHex: string;
  motif: 'leaf' | 'cloud' | 'flower';
  cardLayout: 'featured' | 'offset' | 'arched';
  summaryPlaceholder: string;
  introPlaceholder: string;
  detailsPlaceholder: string;
  relatedInfoPlaceholder: string;
  highlights: Array<{ label: string; detail: string }>;
  galleryImages: Array<{
    id: string;
    src?: string;
    alt: string;
    caption: string;
    artVariant?: 'rings' | 'cards' | 'blocks' | 'arch' | 'waves';
    bgHex: string;
  }>;
  faqs: ServiceFaqItem[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: 'occupational-therapy',
    route: '/services/occupational-therapy',
    index: '01',
    title: 'Occupational Therapy',
    shortTitle: 'Occupational',
    image: BRAND_ASSETS.occupational,
    imageAlt:
      'Illustrative mockup photo of a child threading wooden rings and stacking tactile felt blocks in a sunlit studio',
    accentBg: 'bg-[#FDF2B8]',
    surfaceTint: '#FDF2B8',
    accentHex: '#77B85A',
    secondaryHex: '#F8D94A',
    motif: 'leaf',
    cardLayout: 'featured',
    summaryPlaceholder: '[ADD OCCUPATIONAL THERAPY OVERVIEW]',
    introPlaceholder: '[ADD SERVICE INTRODUCTION]',
    detailsPlaceholder: '[ADD SERVICE DETAILS]',
    relatedInfoPlaceholder: '[ADD RELATED INFORMATION]',
    highlights: [
      { label: '[FOCUS AREA ONE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA TWO]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA THREE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[SESSION FORMAT]', detail: '[ADD EDITABLE DETAIL]' },
    ],
    galleryImages: [
      {
        id: 'ot-g1',
        src: BRAND_ASSETS.occupational,
        alt: 'Child practicing fine-motor stacking activity in bright studio room',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#FDF2B8',
      },
      {
        id: 'ot-g2',
        src: BRAND_ASSETS.heroRoom,
        alt: 'Child balancing across wooden stepping boards with friendly support',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#DCEFD2',
      },
      {
        id: 'ot-g3',
        alt: 'Custom editorial illustration of colourful tactile rings and arches',
        caption: '[ADD ILLUSTRATION CAPTION]',
        artVariant: 'rings',
        bgHex: '#FFF6D0',
      },
    ],
    faqs: [
      {
        id: 'ot-faq-1',
        question: '[FAQ QUESTION PLACEHOLDER ONE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR OCCUPATIONAL THERAPY]',
      },
      {
        id: 'ot-faq-2',
        question: '[FAQ QUESTION PLACEHOLDER TWO]',
        answer: '[ADD ANSWER PLACEHOLDER FOR OCCUPATIONAL THERAPY]',
      },
      {
        id: 'ot-faq-3',
        question: '[FAQ QUESTION PLACEHOLDER THREE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR OCCUPATIONAL THERAPY]',
      },
    ],
  },
  {
    slug: 'speech-therapy',
    route: '/services/speech-therapy',
    index: '02',
    title: 'Speech Therapy',
    shortTitle: 'Speech',
    image: BRAND_ASSETS.speech,
    imageAlt:
      'Illustrative mockup photo of a friendly therapist and young child engaging with picture cards and wooden sound toys',
    accentBg: 'bg-[#DCF0FA]',
    surfaceTint: '#DCF0FA',
    accentHex: '#8CCCEB',
    secondaryHex: '#B9A9E8',
    motif: 'cloud',
    cardLayout: 'offset',
    summaryPlaceholder: '[ADD SPEECH THERAPY OVERVIEW]',
    introPlaceholder: '[ADD SERVICE INTRODUCTION]',
    detailsPlaceholder: '[ADD SERVICE DETAILS]',
    relatedInfoPlaceholder: '[ADD RELATED INFORMATION]',
    highlights: [
      { label: '[FOCUS AREA ONE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA TWO]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA THREE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[SESSION FORMAT]', detail: '[ADD EDITABLE DETAIL]' },
    ],
    galleryImages: [
      {
        id: 'st-g1',
        src: BRAND_ASSETS.speech,
        alt: 'Therapist and child smiling over illustrated picture cards',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#DCF0FA',
      },
      {
        id: 'st-g2',
        src: BRAND_ASSETS.creativePlay,
        alt: 'Child painting playful shapes at sunlit wooden table',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#E9E3FA',
      },
      {
        id: 'st-g3',
        alt: 'Custom editorial illustration of playful sound waves and speech clouds',
        caption: '[ADD ILLUSTRATION CAPTION]',
        artVariant: 'waves',
        bgHex: '#E6F4FC',
      },
    ],
    faqs: [
      {
        id: 'st-faq-1',
        question: '[FAQ QUESTION PLACEHOLDER ONE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR SPEECH THERAPY]',
      },
      {
        id: 'st-faq-2',
        question: '[FAQ QUESTION PLACEHOLDER TWO]',
        answer: '[ADD ANSWER PLACEHOLDER FOR SPEECH THERAPY]',
      },
      {
        id: 'st-faq-3',
        question: '[FAQ QUESTION PLACEHOLDER THREE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR SPEECH THERAPY]',
      },
    ],
  },
  {
    slug: 'behavioural-therapy',
    route: '/services/behavioural-therapy',
    index: '03',
    title: 'Behavioural Therapy',
    shortTitle: 'Behavioural',
    image: BRAND_ASSETS.behavioural,
    imageAlt:
      'Illustrative mockup photo of a therapist sitting beside a child on a woven cream rug building colourful wooden blocks together',
    accentBg: 'bg-[#FFE0DA]',
    surfaceTint: '#FFE0DA',
    accentHex: '#FF806B',
    secondaryHex: '#F8D94A',
    motif: 'flower',
    cardLayout: 'arched',
    summaryPlaceholder: '[ADD BEHAVIOURAL THERAPY OVERVIEW]',
    introPlaceholder: '[ADD SERVICE INTRODUCTION]',
    detailsPlaceholder: '[ADD SERVICE DETAILS]',
    relatedInfoPlaceholder: '[ADD RELATED INFORMATION]',
    highlights: [
      { label: '[FOCUS AREA ONE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA TWO]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[FOCUS AREA THREE]', detail: '[ADD EDITABLE DETAIL]' },
      { label: '[SESSION FORMAT]', detail: '[ADD EDITABLE DETAIL]' },
    ],
    galleryImages: [
      {
        id: 'bt-g1',
        src: BRAND_ASSETS.behavioural,
        alt: 'Therapist and child building wooden block bridge on a soft rug',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#FFE0DA',
      },
      {
        id: 'bt-g2',
        src: BRAND_ASSETS.sensoryWide,
        alt: 'Sunlit modern sensory therapy room with wooden arches and soft cushions',
        caption: '[ADD PHOTO CAPTION]',
        bgHex: '#FDF2B8',
      },
      {
        id: 'bt-g3',
        alt: 'Custom editorial illustration of stacked pastel building blocks and stars',
        caption: '[ADD ILLUSTRATION CAPTION]',
        artVariant: 'blocks',
        bgHex: '#FFEAE5',
      },
    ],
    faqs: [
      {
        id: 'bt-faq-1',
        question: '[FAQ QUESTION PLACEHOLDER ONE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR BEHAVIOURAL THERAPY]',
      },
      {
        id: 'bt-faq-2',
        question: '[FAQ QUESTION PLACEHOLDER TWO]',
        answer: '[ADD ANSWER PLACEHOLDER FOR BEHAVIOURAL THERAPY]',
      },
      {
        id: 'bt-faq-3',
        question: '[FAQ QUESTION PLACEHOLDER THREE]',
        answer: '[ADD ANSWER PLACEHOLDER FOR BEHAVIOURAL THERAPY]',
      },
    ],
  },
];

export function getServiceBySlug(slug: ServiceSlug): ServiceData {
  return SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
}
