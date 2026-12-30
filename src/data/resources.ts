import { BRAND_ASSETS } from './site';
import type { GalleryArtVariant } from './gallery';

export type ResourceCategory =
  | 'All'
  | 'Occupational'
  | 'Speech'
  | 'Behavioural'
  | 'Parent Guides';

export interface ResourceArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<ResourceCategory, 'All'>;
  datePlaceholder: string;
  readingTimePlaceholder: string;
  image?: string;
  imageAlt: string;
  artVariant?: GalleryArtVariant;
  bgHex: string;
  accentHex: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All',
  'Occupational',
  'Speech',
  'Behavioural',
  'Parent Guides',
];

export const RESOURCES: ResourceArticle[] = [
  {
    slug: 'resource-placeholder-one',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Occupational',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    image: BRAND_ASSETS.occupational,
    imageAlt: 'Child participating in wooden ring fine-motor play',
    bgHex: '#FDF2B8',
    accentHex: '#77B85A',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
      {
        heading: '[SECTION HEADING TWO]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — KEEP GUIDANCE ACCURATE AND VERIFIED BY A QUALIFIED THERAPIST.]',
      },
      {
        heading: '[KEY TAKEAWAYS]',
        body: '[ADD SUMMARY NOTES OR CHECKLIST ITEMS HERE.]',
      },
    ],
  },
  {
    slug: 'resource-placeholder-two',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Speech',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    image: BRAND_ASSETS.speech,
    imageAlt: 'Therapist sharing illustrated picture cards with a child',
    bgHex: '#DCF0FA',
    accentHex: '#8CCCEB',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
      {
        heading: '[SECTION HEADING TWO]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — KEEP GUIDANCE ACCURATE AND VERIFIED BY A QUALIFIED THERAPIST.]',
      },
    ],
  },
  {
    slug: 'resource-placeholder-three',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Behavioural',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    image: BRAND_ASSETS.behavioural,
    imageAlt: 'Therapist and child building wooden block structures together',
    bgHex: '#FFE0DA',
    accentHex: '#FF806B',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
      {
        heading: '[SECTION HEADING TWO]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — KEEP GUIDANCE ACCURATE AND VERIFIED BY A QUALIFIED THERAPIST.]',
      },
    ],
  },
  {
    slug: 'resource-placeholder-four',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Parent Guides',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    image: BRAND_ASSETS.creativePlay,
    imageAlt: 'Child happily painting geometric shapes in studio',
    bgHex: '#E9E3FA',
    accentHex: '#B9A9E8',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
      {
        heading: '[SECTION HEADING TWO]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — KEEP GUIDANCE ACCURATE AND VERIFIED BY A QUALIFIED THERAPIST.]',
      },
    ],
  },
  {
    slug: 'resource-placeholder-five',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Parent Guides',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    artVariant: 'arch',
    imageAlt: 'Playful geometric arches illustration',
    bgHex: '#DCEFD2',
    accentHex: '#77B85A',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
    ],
  },
  {
    slug: 'resource-placeholder-six',
    title: '[ARTICLE TITLE]',
    excerpt: '[ARTICLE EXCERPT]',
    category: 'Occupational',
    datePlaceholder: '[PUBLICATION DATE]',
    readingTimePlaceholder: '[READING TIME]',
    artVariant: 'blocks',
    imageAlt: 'Stacked pastel wooden blocks illustration',
    bgHex: '#FDF2B8',
    accentHex: '#F8D94A',
    sections: [
      {
        heading: '[SECTION HEADING ONE]',
        body: '[ADD ARTICLE PARAGRAPH PLACEHOLDER — REPLACE WITH CLINIC-REVIEWED EDUCATIONAL COPY.]',
      },
    ],
  },
];
