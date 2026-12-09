# Product Requirements Document (PRD): Local Social Media Marketing Agency Website

## 1. Project Overview & Objective
- **Project Name:** Local Social Media Management Agency Web Presence (Placeholder Brand: *LocalPulse Media* — update with actual agency name).
- **Business Focus:** A B2B digital marketing agency specializing exclusively in **local social media management** (e.g., Instagram, Facebook, TikTok, Google Business Profile optimization, local community engagement, and short-form local content creation) for brick-and-mortar and regional service businesses.
- **Primary Conversion Goal:** Drive qualified local business owners to **Book a Discovery Call**.
- **Target Audience:** Local business owners, franchise operators, and regional managers (restaurants, clinics, salons, home services, retail boutiques) who lack the time or expertise to maintain an active, revenue-generating social media presence.

---

## 2. Tech Stack & Development Workflow
- **Framework:** Next.js (App Router, `src/` directory structure)
- **Language:** TypeScript (Strict mode enabled)
- **Styling:** Tailwind CSS + Custom CSS (for keyframe animations/micro-interactions)
- **UI Component Library:** `shadcn/ui` (Radix UI primitives)
- **Icons:** `lucide-react`
- **Design & Motion References (For AI Coding Agent):**
  - **Mobbin MCP:** Query Mobbin via MCP for modern B2B agency layouts, clean pricing/service tier cards, trust-building testimonial grids, and frictionless booking flows.
  - **Motionsite:** Reference Motionsite patterns for smooth scroll-triggered reveals, subtle hover states, magnetic CTA buttons, and tactile micro-interactions without sacrificing Core Web Vitals.
- **Code Quality & Review:** Structured cleanly with modular components, clear TypeScript interfaces, and ESLint/Prettier adherence to pass **CodeRabbit** automated PR reviews cleanly.
- **Deployment & Hosting:** Vercel (Edge-ready, optimized `next/image` and `next/font`).

---

## 3. Global Architecture & Navigation
### 3.1. Navigation Bar (Sticky Header)
- **Left:** Agency Logo (SVG/Text mark linking to `/`).
- **Center:** Navigation Links (`Home`, `Services`, `About Us`). Active route indicator included.
- **Right (Primary CTA):** High-contrast `shadcn/ui` Button labeled **"Book a Discovery Call"**.
  - *Behavior:* Clicking this button smoothly scrolls to `#book-call` if on the Home page, or navigates directly to `/#book-call` (or opens a dedicated booking modal/section) from subpages so conversion is always 1 click away.
- **Mobile:** Responsive hamburger menu (`shadcn/ui` Sheet) retaining the visible "Book a Discovery Call" button in the top bar.

### 3.2. Footer
- Quick links (`Home`, `Services`, `About Us`, `Book a Discovery Call`).
- Local service areas badge / contact email & social links.
- Copyright & agency tagline.

---

## 4. Page-by-Page Specifications

### Page 1: Home (`/`)
The primary landing page engineered to establish immediate local authority, showcase social proof, and convert visitors into discovery calls.

1. **Hero Section:**
   - **Headline:** Benefit-driven, clear statement focused on turning local followers into foot traffic and booked appointments.
   - **Subheadline:** Concise explanation of done-for-you local social media management (content creation, posting, community management, local growth).
   - **Primary CTA:** "Book a Discovery Call" (links to `#book-call`).
   - **Secondary CTA:** "Explore Services" (links to `/services`).
   - **Visual Element:** High-craft interactive UI mockup or bento visual showing local social media engagement metrics (e.g., local reach, Google/IG profile visits, DMs turning into bookings) inspired by Motionsite motion principles.
2. **Social Proof / Client Logo Strip:**
   - Subtle grayscale marquee or grid of local business categories/partner logos ("Trusted by 50+ Local Businesses").
3. **Core Value Proposition ("Why Local Social Matters"):**
   - 3-column bento grid highlighting the agency's core pillars:
     1. *Hyper-Local Content Creation* (On-site shoots & short-form video).
     2. *Consistent Daily Management* (Scheduling, captions, hashtags, local SEO).
     3. *Community & DM Conversion* (Turning local comments and messages into real customers).
4. **Services Snapshot:**
   - Clean preview of the 3 core service areas with a CTA linking to `/services` for the full breakdown.
5. **Testimonials Section (Required):**
   - High-trust grid or carousel (`shadcn/ui` Card) featuring authentic-style local client reviews (e.g., *Owner of a Local Coffee Roastery*, *Lead Dentist at a Regional Clinic*, *Founder of a Boutique Fitness Studio*).
   - Include client name, business type, specific measurable outcome (e.g., *"+140% local foot traffic in 90 days"*), and star rating.
6. **Contact & Discovery Call Booking Space (`#book-call`):**
   - Directly linked to the primary navbar CTA.
   - **Left Column:** Compelling copy outlining what happens on the 15-minute discovery call (Free social audit, custom local growth roadmap, zero hard-selling) + 3 bulleted takeaways.
   - **Right Column:** Clean, interactive booking widget/form built with `shadcn/ui` (`Input`, `Select`, `Calendar`/time-slot picker or embedded scheduler placeholder + direct inquiry fallback) with instant validation and confirmation state.

---

### Page 2: Services (`/services`)
A detailed breakdown of the agency's local social media management offerings.

1. **Services Hero:**
   - Clear headline focused on done-for-you social media management tailored for local growth.
2. **Core Service Pillars (Detailed Sections):**
   - **Short-Form Video & On-Site Content:** Reels, TikToks, and photography captured locally.
   - **Full-Service Account Management:** Content calendar, copywriting, scheduling, and cross-platform publishing (Instagram, Facebook, TikTok).
   - **Local Community & Reputation Growth:** Active comment/DM replies, local influencer micro-collaborations, and Google Business Profile social updates.
   - **Paid Local Boosts (Add-on/Integrated):** Hyper-targeted geo-fenced social ads to amplify top-performing organic posts.
3. **How It Works (3-Step Process):**
   - *Step 1: Discovery & Local Audit* -> *Step 2: Monthly Content Shoot & Strategy* -> *Step 3: Daily Execution & Monthly Reporting*.
4. **FAQ Accordion:**
   - Built with `shadcn/ui` Accordion answering common local business owner objections (e.g., *"Do I need to film anything myself?"*, *"How fast will I see local results?"*, *"Which platforms do you manage?"*).
5. **Bottom Conversion Banner:**
   - Direct CTA driving to `/#book-call`.

---

### Page 3: About Us (`/about`)
Humanizes the agency and builds trust with local business owners who care about working with real people who understand their community.

1. **About Hero & Mission:**
   - Story-driven headline about bridging the gap between great local businesses and modern social media attention.
2. **Our Story & Local Philosophy:**
   - Why national cookie-cutter agencies fail local businesses, and why hyper-local storytelling wins.
3. **Core Values / Differentiators:**
   - 3–4 crisp cards (e.g., *Local-First Mindset*, *No Vanity Metrics*, *Done-For-You Simplicity*, *Transparent Reporting*).
4. **Team / Founder Spotlight:**
   - Clean, approachable founder/team cards with roles and brief bios.
5. **Bottom Conversion Banner:**
   - Direct CTA driving to `/#book-call`.

---

## 5. Design System & Motion Guidelines (Mobbin MCP + Motionsite)
- **Aesthetic Direction:** Modern, high-trust, crisp B2B SaaS-meets-creative-agency aesthetic. High contrast, generous whitespace, rounded corners (`rounded-xl` / `rounded-2xl`), subtle 1px borders (`border-border`), and clean typography (`Plus Jakarta Sans` or `Inter` for headings, `Inter` for body).
- **Color Palette:**
  - Crisp light mode default (`#FAFAFA` / `#FFFFFF` backgrounds, `#09090B` primary text) with an energetic, trustworthy brand accent (e.g., Deep Indigo `#4F46E5` or Vibrant Cobalt `#2563EB`) and subtle warm accents for local warmth.
- **Motion & Micro-interactions (Motionsite-inspired):**
  - Use lightweight CSS transitions or `framer-motion` (if installed) for smooth viewport entrance animations (`opacity: 0 -> 1`, `translateY: 16px -> 0`).
  - Subtle hover elevation on service and testimonial cards.
  - Smooth scroll behavior (`scroll-smooth`) across anchor links (`#book-call`).
  - Keep animations strictly GPU-accelerated (`transform`, `opacity`) to maintain 60fps and high Lighthouse scores.

---

## 6. Agent Execution Instructions (For Claude Code)
1. **Reference Lookup:** Before writing UI components, use the **Mobbin MCP** tool to inspect modern agency landing pages, testimonial layouts, and booking sections for structural inspiration, and apply **Motionsite** interaction polish.
2. **Project Setup:**
   - Ensure Next.js App Router, TypeScript, Tailwind CSS, and `shadcn/ui` are properly configured.
   - Install required `shadcn/ui` components: `button`, `card`, `input`, `label`, `textarea`, `select`, `accordion`, `sheet`, `badge`.
3. **Component Architecture:**
   - Keep components modular under `src/components/`:
     - `layout/Navbar.tsx` & `layout/Footer.tsx`
     - `sections/Hero.tsx`, `sections/ValueProps.tsx`, `sections/Testimonials.tsx`, `sections/BookingSection.tsx`, `sections/CtaBanner.tsx`
   - Create clean route files: `src/app/page.tsx`, `src/app/services/page.tsx`, `src/app/about/page.tsx`.
4. **Code Quality (CodeRabbit Readiness):**
   - Strictly type all props, form states, and data arrays (no `any` types).
   - Ensure full accessibility (ARIA labels on mobile menu, semantic HTML `<header>`, `<main>`, `<section>`, `<footer>`, proper form labels).
   - Optimize all placeholder images using `next/image` or clean SVG/CSS UI mockups so there are zero broken external image URLs.
   - Run `npm run build` and `npm run lint` to verify zero TypeScript or ESLint errors before finishing.