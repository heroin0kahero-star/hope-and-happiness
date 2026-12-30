# Hope & Happiness Paediatric Therapy Centre — Interactive Website Mockup

A playful, editorial, multi-page website mockup for **Hope & Happiness Paediatric Therapy Centre** (Horamavu, Bengaluru) that blends the warmth of a modern children's creative studio with refined interactive motion, editable placeholder content, and the clinic's original circular logo.

## User Review & Critical Decisions

> [!IMPORTANT]
> **Confirmed decisions from discovery are locked into this plan.** Because this is a demonstration mockup, no clinic history, therapist names, qualifications, medical claims, prices, phone numbers, addresses, hours, or testimonials will be fabricated—every descriptive slot remains clearly marked as editable placeholder content.

- **Visual Direction (Confirmed)**: Warm cream primary canvas (`#FFFDF6`) paired with deep navy anchors (`#06243B`) and bold editorial playfulness inspired by your moodboard—expressive oversized rounded typography, organic curves, asymmetrical compositions, and restrained pops of sunshine yellow, fresh green, coral, sky blue, and soft lavender.
- **Visual Asset Strategy (Confirmed)**: Generate a cohesive set of 6 bespoke editorial mockup photographs (hero, three therapy disciplines, sensory experience banner, and creative play spotlight) complemented by a custom inline SVG illustration library (clouds, stars, flowers, arches, hand-drawn doodles, and abstract geometric shapes) and your untouched original logo artwork.
- **Animation Suite (Confirmed)**: Implement the full requested Codrops-inspired motion stack—Fullscreen Clip Hero reveal, single-context OGL WebGL Progressive Blur, GSAP Flip Image-to-Content page transitions, and Custom Cursor 017 with SVG displacement distortion (desktop pointer devices only)—all honoring reduced-motion preferences and providing graceful fallbacks.
- **Brand Spelling (Confirmed)**: Use **"Paediatric"** across headings, navigation, labels, and editable copy while preserving your attached circular logo image verbatim.

## 1. Overview & Core Concept

- **What It Does**: Delivers a complete, navigable 9-route website mockup showcasing how Hope & Happiness Paediatric Therapy Centre can present its identity, three core therapy disciplines, environment, visual gallery, editorial resources, and enquiry experience online.
- **Target Audience**: Parents and caregivers looking for a reassuring, joyful paediatric therapy environment—as well as clinic stakeholders reviewing the layout and swapping in final copy, team profiles, and photography later.
- **Key Value**: Proves the full visual tone, page rhythm, interactive transitions, and mobile responsiveness immediately while keeping every word of business data editable from one centralized content configuration.

## 2. User Experience & Visual Design

### Key User Flows

1. **First Impression & Hero Reveal (`/`)**: Visitors land on a full-screen warm cream canvas anchored by the oversized headline *"Little steps. Big possibilities."* and a rounded hero photograph. An orchestrated Fullscreen Clip animation morphs the organic clip-path mask, scales the imagery smoothly, and reveals smaller accompanying tile frames as the visitor settles into *"A space to grow."*
2. **Service Exploration & Shared-Element Navigation (`/` -> `/services/*`)**: Selecting Occupational Therapy, Speech Therapy, or Behavioural Therapy triggers an Image-to-Content transition—smoothly expanding and carrying the clicked card's photograph into the destination page's hero frame while the title, breadcrumbs, editable content blocks, gallery, interactive FAQ accordions, and related services reveal progressively. Direct URL loads and browser back/forward continue to render cleanly.
3. **Interactive Gallery & Lightbox (`/gallery` and Home preview)**: Visitors browse an asymmetrical rounded masonry grid with progressive focus transitions, then open a full-screen lightbox supporting keyboard arrows, Escape to close, and touch swipe navigation.
4. **Editorial Resources & Filtering (`/resources` -> `/resources/:slug`)**: Parents filter placeholder articles by discipline category using clean segmented filter buttons and open a formatted article detail layout with related reading links.
5. **Enquiry Flow (`/contact`)**: Parents complete a validated enquiry form (parent name, phone, email, child's age, service of interest, message, preferred contact method). Because this mockup has no live clinic backend or real phone number yet, submitting validates every field and displays an honest mockup notice explaining that form delivery (or a WhatsApp handoff link) activates once the clinic supplies its real endpoint or contact number—never faking a sent confirmation.

### Visual Identity & Theme

- **Aesthetic Direction**: Modern children's creative studio meets editorial portfolio—warm, joyful, reassuring, and art-directed rather than hospital-sterile or cartoon-cluttered.
- **Color Palette & Mood**:
  - *Primary Canvas (~60%)*: Warm Cream (`#FFFDF6`) with crisp white floating surfaces for navigation and clean contrast.
  - *Structural Anchors (~30%)*: Deep Navy (`#06243B`) for expressive display typography, active UI controls, footer anchor, and readable body ink.
  - *Playful Accents (~10% distributed with intent)*: Sunshine Yellow (`#F8D94A`), Fresh Green (`#77B85A`), Coral (`#FF806B`), Sky Blue (`#8CCCEB`), and Soft Lavender (`#B9A9E8`)—assigned distinctly per therapy discipline (e.g., Occupational: Sunshine Yellow / Fresh Green; Speech: Sky Blue / Lavender; Behavioural: Coral / Sunshine Yellow) and echoed across organic SVG motifs.
- **Typography & Hierarchy**:
  - *Display*: **Fredoka** (rounded, expressive, oversized hero & section titles with `text-wrap: balance` to prevent orphan words).
  - *Body & Navigation*: **Nunito Sans** (clean, warm legibility at 15–17px, comfortable measure, tabular numerals where indices or dates appear).
- **Layout Rhythm & Anti-Clutter Discipline**:
  - Clean single-row floating header with three balanced zones: preserved circular logo + concise wordmark on the left, single-line text links in the center, and one rounded *Book a Session* action on the right (transitioning cleanly into a staggered full-screen mobile menu).
  - Metadata (dates, reading times, placeholder categories) rendered as clean unboxed typography with subtle dot separators rather than candy-colored pill badges.
  - Asymmetrical section pacing alternating airy editorial stories, distinct colour-tinted service compositions, organic SVG wave dividers, and wide sensory photography.

### Interactive Feedback & Motion

- **Fullscreen Clip Effect**: GSAP timeline orchestrating CSS `clip-path` mask morphing, focal scale easing, and staggered mini-tile reveals on the hero showcase.
- **WebGL Progressive Blur**: Single shared OGL rendering canvas layered unobtrusively over opted-in editorial images, applying a scroll-reactive multi-tap progressive blur and whisper-soft grain shader, with automatic CSS blur fallback and zero performance penalty on reduced-motion or mobile viewports.
- **Image-to-Content Transition**: GSAP Flip shared-element coordinator capturing clicked image geometry and animating seamless visual continuity into destination hero headers across Services and editorial cards.
- **Custom Cursor 017**: Desktop-only SVG stroked circle linked to a subtle turbulence displacement filter (`feTurbulence` + `feDisplacementMap`), smoothly trailing the pointer via `gsap.quickTo`. Expands softly over links, gently intensifies wave distortion over service imagery, and displays crisp contextual indicators (`VIEW`, `EXPLORE`, `OPEN`) over interactive media while keeping text selection and touch screens completely native.
- **Supporting Motion**: Subtle scroll-linked parallax, gentle organic float on decorative SVG accents, animated SVG divider paths, smooth interactive carousel swipe/arrows for parent testimonial placeholders, and snappy $\le 200\text{ms}$ hover settling.

## 3. Key Product Decisions & Trade-Offs

- **Single Shared WebGL Context (OGL) with CSS Fallback**:
  - *Chosen Approach*: One persistent lightweight OGL canvas tracks visible target images via bounding rectangles rather than mounting separate WebGL contexts per image.
  - *Why*: Avoids browser WebGL context limits, keeps memory steady across route changes, cleans up cleanly on unmount, and falls back smoothly to standard CSS imagery on mobile or non-WebGL devices.
  - *Alternatives Considered*: Per-component WebGL canvases (risks crashing GPU contexts on multi-image pages) or CSS-only blur (misses the requested optical OGL shader character).
- **Centralized Editable Content Model (Zero Fabricated Claims)**:
  - *Chosen Approach*: Store every heading, placeholder block, service detail, FAQ placeholder, team slot, resource placeholder, and contact field inside structured, strongly typed content files separated from layout components.
  - *Why*: Satisfies the requirement that clinic copy stays strictly placeholder while letting stakeholders drop in final real-world content, phone numbers, and therapist bios without touching UI layout code.
- **6 Bespoke Generated Photographs + Layered Inline SVG Library**:
  - *Chosen Approach*: Generate 6 cohesive, warm, naturally lit mockup photos matching their exact container aspect ratios (`16:9`, `3:4`, `1:1`) and craft bespoke playful SVG illustrations (organic arches, flowers, clouds, stars, studio shapes) to cover secondary gallery items, team frames, resource thumbnails, and decorative layers.
  - *Why*: Keeps generated photography consistent and art-directed under platform generation limits while giving the whole site the tactile, playful studio look from your moodboard.
- **Honest Client-Side Contact Form (No Fake Success State)**:
  - *Chosen Approach*: Full inline validation for every field with a clear mockup status panel summarizing the validated enquiry and offering a ready-to-wire WhatsApp handoff option once the clinic provides its real number.
  - *Why*: Respects the explicit requirement never to simulate fake submissions or invent phone numbers/endpoints.

## 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────┐
│  App Shell & Router (React 19 + React Router + ScrollManager)        │
│  ┌────────────────┐  ┌─────────────────────┐  ┌───────────────────┐  │
│  │ Floating Nav & │  │ Custom Cursor 017   │  │ Shared OGL Canvas │  │
│  │ Mobile Drawer  │  │ (Desktop SVG Filter)│  │ (Progressive Blur)│  │
│  └────────────────┘  └─────────────────────┘  └───────────────────┘  │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │ Image-to-Content Transition Context (GSAP Flip Shared Element)  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────┬────────────────────────────────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        ▼                         ▼                         ▼
┌───────────────┐       ┌───────────────────┐       ┌───────────────┐
│  Home (/)     │       │ Services & Detail │       │ Content Pages │
│  Hero (Clip)  │       │ /services         │       │ /about        │
│  Intro        │       │ /services/occup.. │       │ /gallery      │
│  3 Services   │       │ /services/speech..│       │ /resources    │
│  4 Features   │       │ /services/behav.. │       │ /resources/:s │
│  Experience   │       │                   │       │ /contact      │
│  Gallery Prev │       │ Hero receives Flip│       │               │
│  Testimonials │       │ image, Gallery,   │       │ Lightbox,     │
│  CTA + Footer │       │ FAQs, Related CTA │       │ Filters, Form │
└───────┬───────┘       └─────────┬─────────┘       └───────┬───────┘
        └─────────────────────────┼─────────────────────────┘
                                  ▼
┌──────────────────────────────────────────────────────────────────────┐
│  Centralized Editable Data & Asset Layer                             │
│  Services · Gallery · Team Placeholders · Resources · Contact Slots  │
│  6 Bespoke Generated Mockup Photos + Original Logo + SVG Art Kit     │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Editable Content Records**: Strongly typed collections for Navigation, Services (slug, title, accent tokens, image, placeholder sections, FAQ placeholders), Gallery items (aspect ratio, caption placeholder, image or SVG art composition, category), Team member placeholder slots, Resource articles (slug, category, placeholder excerpt/body, reading time placeholder), Testimonials (placeholder quote/name), and Clinic Contact placeholders (referencing `hope_happiness_peads_clinic` and Horamavu, Bengaluru only as given).
- **Interactive UI State**: Active route & scroll position, mobile drawer open/close, selected Image-to-Content handoff payload (source rect, image URL, target slug), gallery lightbox active index & swipe gestures, testimonial carousel active index & touch offset, resources category filter state, FAQ accordion expanded items, and contact form values/validation errors/honest mockup confirmation panel.

### Interactive Component & State Mapping

- **Floating Navigation**: Tracks scroll threshold for surface elevation transition, highlights active route indicator, opens/closes full-screen mobile drawer with staggered link animation and Escape/focus management.
- **Hero Fullscreen Clip**: Runs once on mount (instant final layout when reduced motion is enabled) to morph clip-path framing and reveal the secondary mini-tile strip without blocking CTA clicks.
- **Service Cards & Detail Pages**: Clicking any service card records the thumbnail's bounding box, triggers the GSAP Flip transition into the destination service hero, and synchronizes scroll position. Accordion FAQs toggle cleanly with keyboard support.
- **Gallery & Lightbox**: Supports asymmetrical bento/masonry browsing, click-to-open modal with smooth scale transition, left/right button & keyboard arrow cycling, touch swipe gestures, and Escape close with focus restoration.
- **Testimonial Carousel**: Smooth sliding transition with previous/next controls, pagination dots, and pointer/touch swipe support.
- **Resources Directory**: Functional category filter buttons instantaneously filter placeholder articles; clicking opens the dedicated detail layout with matching category context and related placeholders.
- **Contact Enquiry Form**: Real-time/submit validation (required fields, email format, phone format) producing accessible inline error messages and a transparent mockup-mode summary card explaining backend/WhatsApp activation once real clinic details are provided.

### Key Dependencies to Install

- `react-router-dom` (multi-page routing with back/forward & direct URL support)
- `gsap` (timeline orchestration, ScrollTrigger, and Flip shared-element transitions)
- `ogl` (lightweight WebGL engine for the shared progressive blur shader canvas)
