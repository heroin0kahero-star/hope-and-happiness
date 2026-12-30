/**
 * Centralized editable content tokens for the Hope & Happiness Paediatric Therapy Centre mockup.
 * Swap any bracketed placeholder below with verified clinic details without editing layout components.
 */

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/image_92ec9e06.png',
  heroRoom: '/src/assets/images/hero_therapy_room_1798611481766.jpg',
  occupational: '/src/assets/images/service_occupational_1798611484440.jpg',
  speech: '/src/assets/images/service_speech_1798611482880.jpg',
  behavioural: '/src/assets/images/service_behavioural_1798611485842.jpg',
  sensoryWide: '/src/assets/images/experience_sensory_wide_1798611485524.jpg',
  creativePlay: '/src/assets/images/gallery_creative_play_1798611486201.jpg',
} as const;

export const SITE_INFO = {
  name: 'Hope & Happiness Paediatric Therapy Centre',
  shortName: 'Hope & Happiness',
  locationReference: 'Horamavu, Bengaluru',
  instagramHandle: 'hope_happiness_peads_clinic',
  instagramUrl: 'https://instagram.com/hope_happiness_peads_clinic',
  /** Leave empty until the clinic supplies an official WhatsApp number (e.g. '9198XXXXXXXX'). */
  whatsappNumber: '',
  contactPlaceholders: {
    address: '[CLINIC ADDRESS]',
    phone: '[PHONE NUMBER]',
    email: '[EMAIL ADDRESS]',
    hours: '[OPENING HOURS]',
    maps: '[GOOGLE MAPS LOCATION]',
  },
  mockupNotice:
    'Interactive website mockup. All descriptive copy, names, quotes, and contact details are editable placeholders.',
} as const;

export const HOME_CONTENT = {
  hero: {
    headlineLine1: 'Little steps.',
    headlineLine2: 'Big possibilities.',
    description: '[ADD HERO DESCRIPTION]',
    primaryCta: '[PRIMARY CTA]',
    secondaryCta: '[SECONDARY CTA]',
    floatingTags: ['Occupational', 'Speech', 'Behavioural'],
  },
  intro: {
    heading: 'A space to grow.',
    description: '[ADD CLINIC INTRODUCTION]',
    linkLabel: 'Explore About the Centre',
  },
  features: [
    {
      id: 'feature-1',
      index: '01',
      title: '[FEATURE ONE]',
      description: '[ADD SHORT PLACEHOLDER DESCRIPTION FOR THIS CENTRE HIGHLIGHT]',
      accentBg: 'bg-[#FDF2B8]',
      accentColor: '#F8D94A',
      motif: 'sun' as const,
    },
    {
      id: 'feature-2',
      index: '02',
      title: '[FEATURE TWO]',
      description: '[ADD SHORT PLACEHOLDER DESCRIPTION FOR THIS CENTRE HIGHLIGHT]',
      accentBg: 'bg-[#DCEFD2]',
      accentColor: '#77B85A',
      motif: 'leaf' as const,
    },
    {
      id: 'feature-3',
      index: '03',
      title: '[FEATURE THREE]',
      description: '[ADD SHORT PLACEHOLDER DESCRIPTION FOR THIS CENTRE HIGHLIGHT]',
      accentBg: 'bg-[#DCF0FA]',
      accentColor: '#8CCCEB',
      motif: 'cloud' as const,
    },
    {
      id: 'feature-4',
      index: '04',
      title: '[FEATURE FOUR]',
      description: '[ADD SHORT PLACEHOLDER DESCRIPTION FOR THIS CENTRE HIGHLIGHT]',
      accentBg: 'bg-[#FFE0DA]',
      accentColor: '#FF806B',
      motif: 'flower' as const,
    },
  ],
  experience: {
    heading: '[ADD SECTION HEADING]',
    description: '[ADD SECTION DESCRIPTION]',
    caption: 'Illustrative mockup studio environment',
  },
  testimonials: [
    {
      id: 'quote-1',
      quote: '[PARENT TESTIMONIAL]',
      author: '[PARENT NAME]',
      meta: '[OPTIONAL CHILD AGE OR SERVICE LABEL]',
      accent: '#F8D94A',
    },
    {
      id: 'quote-2',
      quote: '[PARENT TESTIMONIAL]',
      author: '[PARENT NAME]',
      meta: '[OPTIONAL CHILD AGE OR SERVICE LABEL]',
      accent: '#8CCCEB',
    },
    {
      id: 'quote-3',
      quote: '[PARENT TESTIMONIAL]',
      author: '[PARENT NAME]',
      meta: '[OPTIONAL CHILD AGE OR SERVICE LABEL]',
      accent: '#FF806B',
    },
    {
      id: 'quote-4',
      quote: '[PARENT TESTIMONIAL]',
      author: '[PARENT NAME]',
      meta: '[OPTIONAL CHILD AGE OR SERVICE LABEL]',
      accent: '#B9A9E8',
    },
  ],
  finalCta: {
    heading: "Let's take the next step.",
    description: '[ADD FINAL CTA DESCRIPTION]',
    primaryCta: '[BOOK A SESSION]',
    secondaryCta: '[CONTACT THE CENTRE]',
  },
} as const;

export const TEAM_PLACEHOLDERS = [
  {
    id: 'team-1',
    name: '[THERAPIST NAME]',
    title: '[PROFESSIONAL TITLE]',
    qualifications: '[QUALIFICATIONS]',
    bio: '[SHORT BIO]',
    bg: '#FDF2B8',
    accent: '#77B85A',
    motif: 'sun' as const,
  },
  {
    id: 'team-2',
    name: '[THERAPIST NAME]',
    title: '[PROFESSIONAL TITLE]',
    qualifications: '[QUALIFICATIONS]',
    bio: '[SHORT BIO]',
    bg: '#DCF0FA',
    accent: '#B9A9E8',
    motif: 'cloud' as const,
  },
  {
    id: 'team-3',
    name: '[THERAPIST NAME]',
    title: '[PROFESSIONAL TITLE]',
    qualifications: '[QUALIFICATIONS]',
    bio: '[SHORT BIO]',
    bg: '#FFE0DA',
    accent: '#FF806B',
    motif: 'flower' as const,
  },
  {
    id: 'team-4',
    name: '[THERAPIST NAME]',
    title: '[PROFESSIONAL TITLE]',
    qualifications: '[QUALIFICATIONS]',
    bio: '[SHORT BIO]',
    bg: '#E9E3FA',
    accent: '#8CCCEB',
    motif: 'star' as const,
  },
] as const;
