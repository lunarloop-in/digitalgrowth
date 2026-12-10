export interface NavItem {
  label: string;
  href: string;
}

export interface ClientCategoryLogo {
  name: string;
  category: string;
  district: string;
  wordmarkClassName: string;
}

export interface ValuePillar {
  id: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  accentBg: "teal" | "peach" | "amber";
  iconName: "video" | "calendar" | "message";
}

export interface ImpactStat {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface LocalCaseStudy {
  id: string;
  category: string;
  title: string;
  district: string;
  metricBadge: string;
  summary: string;
  deliverables: string[];
  accentBg: "teal" | "peach" | "amber";
  imageSrc: string;
  imageAlt: string;
  mockStats: {
    reach: CaseStudyMetric;
    visits: CaseStudyMetric;
    bookings: CaseStudyMetric;
  };
}

export interface TestimonialItem {
  id: string;
  kind: "text" | "video";
  column: 1 | 2 | 3;
  quote: string;
  headline?: string;
  duration?: string;
  clientName: string;
  role: string;
  businessType: string;
  district: string;
  outcome: string;
  rating: number;
  imageSrc: string;
  imageAlt: string;
}

export interface DetailedServicePillar {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  outcomeMetric: string;
  accentBg: "teal" | "peach" | "amber" | "surface";
  iconName: "video" | "layers" | "mapPin" | "megaphone";
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  timeline: string;
  description: string;
  outputs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName: "mapPin" | "barChart" | "sparkles" | "shieldCheck";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  districtsCovered: string;
  bio: string;
  specialty: string;
  initials: string;
  imageSrc: string;
  imageAlt: string;
  accentBg: "teal" | "peach" | "amber";
}

export const AGENCY_BRAND = {
  name: "digitalgrowth",
  tagline: "Hyper-local social media management that turns neighborhood views into booked visits.",
  email: "hello@digitalgrowth.local",
  phone: "(555) 234-8910",
  districtsSummary: "Serving 6+ Metro & Suburban Districts",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
];

export const DISTRICT_PARTNERS: ClientCategoryLogo[] = [
  {
    name: "ALDER & BEAN",
    category: "Specialty Cafe",
    district: "Northside",
    wordmarkClassName: "font-serif italic text-base tracking-wide sm:text-lg",
  },
  {
    name: "CRESTVIEW DENTAL",
    category: "Healthcare Clinic",
    district: "Oakridge",
    wordmarkClassName:
      "font-sans font-extrabold text-xs tracking-[0.14em] uppercase sm:text-sm sm:tracking-[0.16em]",
  },
  {
    name: "forma pilates",
    category: "Boutique Fitness",
    district: "Midtown",
    wordmarkClassName: "font-sans font-light text-lg tracking-tight lowercase sm:text-xl",
  },
  {
    name: "Harbor Hearth",
    category: "Hospitality",
    district: "Waterfront",
    wordmarkClassName: "font-serif font-semibold text-base tracking-tight sm:text-lg",
  },
  {
    name: "LUMEN ATELIER",
    category: "Salon & Spa",
    district: "West End",
    wordmarkClassName:
      "font-sans font-medium text-xs tracking-[0.2em] uppercase sm:text-sm sm:tracking-[0.24em]",
  },
  {
    name: "Summit Craft Co.",
    category: "Home Services",
    district: "South Valley",
    wordmarkClassName: "font-mono font-bold text-sm tracking-tight sm:text-base",
  },
];

export const CORE_VALUE_PILLARS: ValuePillar[] = [
  {
    id: "hyper-local-content",
    kicker: "01 • ON-SITE",
    title: "Hyper-Local Content Creation",
    description:
      "Monthly on-site shoots at your storefront—authentic Reels, TikToks, and crisp photos locals recognize.",
    highlights: [
      "1 on-site shoot day / mo",
      "12–16 vertical short-form videos",
      "Neighborhood storytelling hooks",
    ],
    accentBg: "teal",
    iconName: "video",
  },
  {
    id: "consistent-management",
    kicker: "02 • DAILY OPS",
    title: "Consistent Daily Management",
    description:
      "We run your entire calendar—local copywriting, geo-tagged scheduling, and cross-platform publishing.",
    highlights: [
      "Done-for-you editorial calendar",
      "Local SEO & neighborhood hashtags",
      "Google Business Profile updates",
    ],
    accentBg: "peach",
    iconName: "calendar",
  },
  {
    id: "community-conversion",
    kicker: "03 • GROWTH",
    title: "Community & DM Conversion",
    description:
      "We reply to neighborhood comments, turn DMs into bookings, and partner with local micro-creators.",
    highlights: [
      "Daily comment & DM engagement",
      "Direct booking link funnels",
      "Local creator micro-collabs",
    ],
    accentBg: "amber",
    iconName: "message",
  },
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: "6+",
    label: "Districts Covered",
    detail:
      "Dedicated on-site creators embedded across metro, suburban, and waterfront neighborhoods.",
  },
  {
    value: "54+",
    label: "Local Businesses",
    detail:
      "Independent restaurants, clinics, salons, boutiques, and multi-location regional operators.",
  },
  {
    value: "3.2x",
    label: "Avg. Visit & Booking Lift",
    detail:
      "Measured across Google Business clicks, Instagram link taps, and tracked DM inquiries within 90 days.",
  },
];

export const LOCAL_CASE_STUDIES: LocalCaseStudy[] = [
  {
    id: "alder-bean",
    category: "Food & Beverage • Northside District",
    title: "Neighborhood Coffee Roastery",
    district: "Northside & Midtown",
    metricBadge: "+140% Weekend Foot Traffic",
    summary:
      "Replaced generic latte stock posts with behind-the-counter barista Reels, seasonal menu drops, and geo-tagged weekend Stories that turned local scrollers into morning regulars.",
    deliverables: ["Bi-weekly Reels shoots", "Google Business photo sync", "Local foodie collabs"],
    accentBg: "teal",
    imageSrc: "/images/case-coffee.jpg",
    imageAlt:
      "Barista pouring latte art while a creator films a vertical Reel on a smartphone stabilizer",
    mockStats: {
      reach: { value: "84.2K", label: "Local views" },
      visits: { value: "+210%", label: "Maps clicks" },
      bookings: { value: "180+", label: "Catering DMs" },
    },
  },
  {
    id: "crestview-dental",
    category: "Regional Clinic • Oakridge District",
    title: "Multi-District Family Dental Practice",
    district: "Oakridge & West End",
    metricBadge: "62 New Patient Bookings / Mo",
    summary:
      "Humanized the doctors with 30-second myth-busting videos and warm clinic walkthroughs, paired with fast DM triage that connected nervous first-time patients straight to scheduling.",
    deliverables: [
      "Doctor-led educational Reels",
      "DM-to-booking workflow",
      "Geo-fenced local boosts",
    ],
    accentBg: "peach",
    imageSrc: "/images/case-dental.jpg",
    imageAlt:
      "Lead dentist speaking on camera during an on-site short-form video shoot inside the clinic",
    mockStats: {
      reach: { value: "51.8K", label: "District reach" },
      visits: { value: "4.9★", label: "Profile lift" },
      bookings: { value: "62", label: "Booked consults" },
    },
  },
  {
    id: "forma-pilates",
    category: "Boutique Wellness • Midtown District",
    title: "Reformer Pilates & Wellness Studio",
    district: "Midtown & Waterfront",
    metricBadge: "Intro Pass Waitlist in 6 Weeks",
    summary:
      "Captured high-energy studio atmosphere and member transformations across three neighborhood spots, turning Stories polls and local creator visits into recurring monthly memberships.",
    deliverables: [
      "Full IG & TikTok management",
      "Creator guest-pass nights",
      "Story conversion sequences",
    ],
    accentBg: "amber",
    imageSrc: "/images/case-pilates.jpg",
    imageAlt: "Bright sunlit reformer pilates class inside a warm oak and sage studio",
    mockStats: {
      reach: { value: "112K", label: "Local views" },
      visits: { value: "1,420", label: "Profile taps" },
      bookings: { value: "94", label: "Intro passes" },
    },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "v-harbor-hearth",
    kind: "video",
    column: 1,
    headline: "How Monthly On-Site Reels Booked Out Our Weekend Patio",
    duration: "0:48",
    quote:
      "We used to have quiet Thursday nights and unpredictable patio weekends. Once digitalgrowth started filming our wood-fired prep and sunset pours once a month, locals tagged friends nonstop and weekend reservations filled two weeks ahead.",
    clientName: "Marco Vance",
    role: "Founder",
    businessType: "Harbor Hearth Kitchen",
    district: "Waterfront",
    outcome: "100% weekend patio capacity",
    rating: 5,
    imageSrc: "/images/client-marco.jpg",
    imageAlt: "Marco Vance, founder of Harbor Hearth Kitchen, inside his sunlit waterfront bistro",
  },
  {
    id: "t-coffee",
    kind: "text",
    column: 1,
    quote:
      "Before working with digitalgrowth, we posted once every three weeks whenever I remembered. Now their crew shows up once a month, films our seasonal drinks, and our Saturday line goes out the door.",
    clientName: "Elena Morales",
    role: "Owner",
    businessType: "Alder & Bean Roasters",
    district: "Northside",
    outcome: "+140% local foot traffic in 90 days",
    rating: 5,
    imageSrc: "/images/team-sofia.jpg",
    imageAlt: "Portrait of Elena Morales, owner of Alder and Bean Roasters",
  },
  {
    id: "t-apothecary",
    kind: "text",
    column: 1,
    quote:
      "We went from posting random product shots to 30-second refill stories neighbors actually save and share. Every Saturday market now brings new local faces straight to our counter.",
    clientName: "Tariq Hassan",
    role: "Owner",
    businessType: "Cedar & Sage Apothecary",
    district: "Riverside",
    outcome: "+125% weekend foot traffic",
    rating: 5,
    imageSrc: "/images/hero1.png",
    imageAlt: "Portrait of Tariq Hassan, owner of Cedar and Sage Apothecary",
  },
  {
    id: "t-dental",
    kind: "text",
    column: 2,
    quote:
      "Patients literally walk into our Oakridge clinic saying they saw Dr. Patel on Instagram Reels. Their DM management alone fills 15+ hygiene and cosmetic consults every single month.",
    clientName: "Dr. Rohan Patel",
    role: "Lead Dentist",
    businessType: "Crestview Dental Studio",
    district: "Oakridge",
    outcome: "62 new patient bookings/mo",
    rating: 5,
    imageSrc: "/images/client-rohan.jpg",
    imageAlt: "Portrait of Dr. Rohan Patel, lead dentist at Crestview Dental Studio",
  },
  {
    id: "t-home-craft",
    kind: "text",
    column: 2,
    quote:
      "Homeowners in South Valley want to trust who they invite into their house. Showing our crew's real finish work and quick walk-through clips tripled our inbound neighborhood quote requests without ad waste.",
    clientName: "Marcus Sterling",
    role: "Owner",
    businessType: "Summit Home Craft",
    district: "South Valley",
    outcome: "3.4x local quote requests",
    rating: 5,
    imageSrc: "/images/hero-strategist.jpg",
    imageAlt: "Portrait of Marcus Sterling, owner of Summit Home Craft",
  },
  {
    id: "t-bakery",
    kind: "text",
    column: 2,
    quote:
      "Their short-form morning bake Reels and geo-tagged weekend Stories brought new locals straight to our counter every Saturday by 9 AM without us touching a camera.",
    clientName: "Devon Brooks",
    role: "Owner",
    businessType: "Harbor & Grain Bakery",
    district: "Eastside",
    outcome: "+95% weekend pastry sell-outs",
    rating: 5,
    imageSrc: "/images/hero-creator.jpg",
    imageAlt: "Portrait of Devon Brooks, owner of Harbor and Grain Bakery",
  },
  {
    id: "t-salon",
    kind: "text",
    column: 3,
    quote:
      "Our stylists hated stopping mid-appointment to film trends. digitalgrowth captures a full month of color transformations in one relaxed morning shoot—and 88% of new guests now rebook directly.",
    clientName: "Nadia Kowalski",
    role: "Founder",
    businessType: "Lumen Hair Atelier",
    district: "West End",
    outcome: "88% repeat chair bookings",
    rating: 5,
    imageSrc: "/images/hero2.png",
    imageAlt: "Portrait of Nadia Kowalski, founder of Lumen Hair Atelier",
  },
  {
    id: "v-pilates",
    kind: "video",
    column: 3,
    headline: "Scaling Morning Classes to a 6-Week Neighborhood Waitlist",
    duration: "0:54",
    quote:
      "National agencies never understood our neighborhood vibe. digitalgrowth knows our street, our regulars, and our neighboring boutiques—and our morning classes have had a waitlist since week six.",
    clientName: "Claire Henderson",
    role: "Founder",
    businessType: "Forma Pilates Collective",
    district: "Midtown",
    outcome: "4.2x local reach & studio waitlist",
    rating: 5,
    imageSrc: "/images/client-claire.jpg",
    imageAlt: "Claire Henderson, founder of Forma Pilates Collective, inside her sunlit studio",
  },
  {
    id: "t-vet",
    kind: "text",
    column: 3,
    quote:
      "Pet owners choose a vet based on warmth and trust. Their monthly on-site shoots capture our doctors with real neighborhood pups, and our booking inbox stays full all month.",
    clientName: "Hannah Park",
    role: "Founder",
    businessType: "Oakwood Veterinary Clinic",
    district: "Harborview",
    outcome: "45 new pet-care bookings/mo",
    rating: 5,
    imageSrc: "/images/team-maya.jpg",
    imageAlt: "Portrait of Hannah Park, founder of Oakwood Veterinary Clinic",
  },
];

export const DETAILED_SERVICES: DetailedServicePillar[] = [
  {
    id: "short-form-video",
    badge: "01 • Production",
    title: "Short-Form Video & On-Site Content",
    subtitle: "Reels, TikToks, and crisp photography captured inside your real space.",
    description:
      "Your customers trust real faces, real craft, and real local landmarks—not recycled templates. Our production team visits your location monthly with compact cinema gear, guides your staff effortlessly, and delivers a full month of scroll-stopping vertical video and editorial photos.",
    deliverables: [
      "Monthly 3-hour on-site shoot across 1 or multiple district locations",
      "12–16 edited Reels / TikToks with local hooks & burned-in captions",
      "25+ color-graded lifestyle, team, and product/service stills",
      "Zero awkward scripting—natural 15-minute founder prompts",
    ],
    outcomeMetric: "Avg. 3.8x higher local watch time",
    accentBg: "teal",
    iconName: "video",
  },
  {
    id: "account-management",
    badge: "02 • Execution",
    title: "Full-Service Account Management",
    subtitle: "Content calendar, copywriting, scheduling, and cross-platform publishing.",
    description:
      "Hand over the mental load completely. We plan every post around local events, seasonal demand, and neighborhood trends, write clear conversion-focused captions, and publish consistently across Instagram, Facebook, and TikTok.",
    deliverables: [
      "Monthly visual content calendar approved by you in 5 minutes",
      "Cross-platform publishing (Instagram, Facebook, TikTok)",
      "Local keyword captions, alt-text accessibility, and geo-tagging",
      "Weekly Story sequences designed to drive link clicks & calls",
    ],
    outcomeMetric: "100% hands-off publishing consistency",
    accentBg: "peach",
    iconName: "layers",
  },
  {
    id: "community-reputation",
    badge: "03 • Conversion",
    title: "Local Community & Reputation Growth",
    subtitle: "Active comment/DM replies, micro-creator collabs, and Google Business updates.",
    description:
      "Social media is a two-way neighborhood street. We keep your comments warm, answer common booking questions in DMs quickly, coordinate visits with trusted local voices, and sync fresh updates to your Google Business Profile.",
    deliverables: [
      "Daily comment replies & DM inquiry routing to your booking link",
      "Weekly Google Business Profile posts & photo updates for Maps SEO",
      "Vetted neighborhood micro-influencer & cross-business collabs",
      "Review-generation social templates to lift local trust",
    ],
    outcomeMetric: "+165% average Google Maps actions",
    accentBg: "amber",
    iconName: "mapPin",
  },
  {
    id: "paid-local-boosts",
    badge: "04 • Amplification",
    title: "Paid Local Boosts (Add-On)",
    subtitle: "Hyper-targeted geo-fenced ads that amplify your winning organic posts.",
    description:
      "Once we spot which organic Reels resonate most with locals, we put smart, focused ad spend behind them—targeting a tight 3-to-10 mile radius around your storefront or service districts so your best stories reach ready-to-book neighbors.",
    deliverables: [
      "Strict 3–10 mile geo-fenced radius targeting per district",
      "Ad amplification of top-performing organic Reels & offers",
      "Click-to-Call, Direction, and Booking-Link campaign optimization",
      "Clear cost-per-local-lead reporting with zero wasted impressions",
    ],
    outcomeMetric: "2.9x return on local ad spend",
    accentBg: "surface",
    iconName: "megaphone",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discovery & Local Audit",
    timeline: "Week 1",
    description:
      "We audit your current social profiles, Google Business listing, and top 3 neighborhood competitors, then map out your district audience and highest-converting offers.",
    outputs: [
      "15-min kickoff & brand voice sync",
      "District competitor & Maps audit",
      "90-day content pillar roadmap",
    ],
  },
  {
    stepNumber: "02",
    title: "Monthly Shoot & Strategy",
    timeline: "Week 2",
    description:
      "Our local creator team comes to you for one streamlined shoot session. Within 5 business days, your entire month of Reels, photos, and captions is ready for one-click approval.",
    outputs: [
      "Guided 3-hour on-site shoot",
      "Full month visual grid & Reels",
      "One-tap Slack/email approval",
    ],
  },
  {
    stepNumber: "03",
    title: "Daily Execution & Reporting",
    timeline: "Ongoing",
    description:
      "We publish on schedule, nurture every local comment and DM, sync Google updates, and send a plain-English monthly scorecard focused on profile visits, clicks, and bookings.",
    outputs: [
      "Daily publishing & DM triage",
      "Google Business weekly sync",
      "Clear ROI & foot-traffic scorecard",
    ],
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    id: "faq-filming",
    question: "Do I need to film anything myself or be on camera the whole time?",
    answer:
      "Not at all. Our on-site production crew handles filming, lighting, audio, and framing during one scheduled monthly visit. If you prefer staying behind the scenes, we build high-performing Reels around your craft, space, team, and customer experience with natural voiceovers or crisp captions.",
  },
  {
    id: "faq-results-speed",
    question: "How fast will I see real local results—not just random likes?",
    answer:
      "Most partners see measurable lifts in local profile visits and Google Business Profile actions within the first 30 to 45 days. By day 90—once three shoot cycles and geo-tagged engagement compound—clients typically see steady increases in DM inquiries, phone taps, and weekend walk-ins.",
  },
  {
    id: "faq-platforms",
    question: "Which platforms do you manage?",
    answer:
      "Every core plan covers Instagram, Facebook, TikTok, and weekly Google Business Profile updates. We tailor aspect ratios, captions, and posting times to each platform so your brand looks native everywhere locals search.",
  },
  {
    id: "faq-multi-district",
    question: "We operate across multiple districts or locations. Can you manage all of them?",
    answer:
      "Yes. Multi-location and multi-district service businesses are our sweet spot. We coordinate shoots across branches, tailor neighborhood hooks for each district, and keep your brand identity unified while speaking directly to each local community.",
  },
  {
    id: "faq-contracts",
    question: "Are we locked into a 12-month contract?",
    answer:
      "We recommend a 90-day initial sprint so our content shoots and local algorithm signals have room to compound, after which partnerships continue on a straightforward month-to-month basis.",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: "local-first",
    title: "Local-First Mindset",
    description:
      "We know which streets get weekend foot traffic, which local events matter, and how neighbors actually talk—because we live and film in the same districts you serve.",
    iconName: "mapPin",
  },
  {
    id: "no-vanity",
    title: "No Vanity Metrics",
    description:
      "100,000 views from another country won't fill a Tuesday afternoon appointment. We optimize for district reach, map clicks, DMs, and booked revenue.",
    iconName: "barChart",
  },
  {
    id: "done-for-you",
    title: "Done-For-You Simplicity",
    description:
      "Owners should be serving customers, not stressing over trending audio at 10 PM. One monthly shoot and one quick approval keep your entire feed running.",
    iconName: "sparkles",
  },
  {
    id: "transparent",
    title: "Transparent Reporting",
    description:
      "No jargon-heavy PDFs. Every month you get a crisp 1-page breakdown of what performed best, how many local leads came in, and what we're shooting next.",
    iconName: "shieldCheck",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "maya-lin",
    name: "Maya Lin",
    role: "Founder & Local Growth Strategist",
    districtsCovered: "Midtown & Waterfront Districts",
    bio: "Spent 8 years leading regional retail marketing before founding digitalgrowth to give independent storefronts and clinics agency-grade creative without the corporate fluff.",
    specialty: "Multi-District Growth & Conversion Funnels",
    initials: "ML",
    imageSrc: "/images/team-maya.jpg",
    imageAlt: "Portrait of Maya Lin, Founder and Local Growth Strategist",
    accentBg: "teal",
  },
  {
    id: "jordan-okafor",
    name: "Jordan Okafor",
    role: "Head of Short-Form Production",
    districtsCovered: "Northside & Oakridge Districts",
    bio: "Documentary filmmaker turned Reels & TikTok director. Specializes in capturing authentic, unscripted 30-second stories inside bustling kitchens, salons, and clinics.",
    specialty: "On-Site Reels & Storyboarding",
    initials: "JO",
    imageSrc: "/images/team-jordan.jpg",
    imageAlt: "Portrait of Jordan Okafor, Head of Short-Form Production",
    accentBg: "amber",
  },
  {
    id: "sofia-alvarez",
    name: "Sofia Alvarez",
    role: "Community & Reputation Lead",
    districtsCovered: "West End & South Valley",
    bio: "Manages daily neighborhood engagement, creator collaborations, and Google Business Profile optimization so every comment and DM turns into a warm local introduction.",
    specialty: "DM Conversion & Local SEO",
    initials: "SA",
    imageSrc: "/images/team-sofia.jpg",
    imageAlt: "Portrait of Sofia Alvarez, Community and Reputation Lead",
    accentBg: "peach",
  },
];

export const DISTRICT_OPTIONS = [
  "Northside District",
  "Midtown District",
  "Oakridge District",
  "Waterfront District",
  "West End District",
  "South Valley / Multi-District",
] as const;

export type DistrictOption = (typeof DISTRICT_OPTIONS)[number];

export interface DistrictLinkItem {
  slug: string;
  label: string;
  optionValue: DistrictOption;
}

export const FOOTER_DISTRICT_LINKS: DistrictLinkItem[] = [
  { slug: "northside", label: "Northside", optionValue: "Northside District" },
  { slug: "midtown", label: "Midtown", optionValue: "Midtown District" },
  { slug: "oakridge", label: "Oakridge", optionValue: "Oakridge District" },
  { slug: "waterfront", label: "Waterfront", optionValue: "Waterfront District" },
  { slug: "west-end", label: "West End", optionValue: "West End District" },
  { slug: "south-valley", label: "South Valley", optionValue: "South Valley / Multi-District" },
];

export const DISTRICT_SELECT_EVENT = "digitalgrowth:select-district";

export const BUSINESS_TYPE_OPTIONS = [
  "Restaurant / Cafe / Hospitality",
  "Dental / Medical / Wellness Clinic",
  "Salon / Spa / Aesthetic Studio",
  "Fitness / Pilates / Coaching",
  "Home Services / Trades",
  "Retail Boutique / Multi-Location Brand",
] as const;

export const TIME_SLOT_OPTIONS = ["9:30 AM", "11:00 AM", "1:30 PM", "3:00 PM", "4:30 PM"] as const;
