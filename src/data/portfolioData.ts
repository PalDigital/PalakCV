export type ProjectCategory =
  | 'All Projects'
  | 'Graphic Design'
  | 'UI/UX Design'
  | 'Social Media Design'
  | 'Branding'
  | 'Website Design'
  | 'Digital Marketing';

export interface SkillItem {
  name: string;
  level: number;
  summary: string;
  iconName: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'Design' | 'Marketing' | 'Analytics';
  proficiency: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All Projects'>[];
  client: string;
  year: string;
  role: string;
  shortDescription: string;
  imageUrl?: string;
  customVisualType?: 'website-editorial' | 'marketing-funnel';
  objectives: string[];
  approach: string;
  deliverables: string[];
  tools: string[];
  results: { label: string; value: string; context: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  responsibilities: string[];
  achievements: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  credentialNote: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  avatarBg: string;
  rating: number;
  quote: string;
  outcomeMetric: string;
}

export const PROFILE = {
  name: 'Palak Patel',
  brandMark: 'Palak Patel',
  headline: 'Creative Designer & Digital Marketing Specialist',
  subheading:
    'I design meaningful digital experiences and create marketing strategies that help brands grow.',
  location: 'Bengaluru & Remote Worldwide',
  email: 'hello@palakpatel.studio',
  phone: '+91 98204 51720',
  whatsappNumber: '919820451720',
  whatsappDisplay: '+91 98204 51720',
  resumeUrl: '/Palak_Patel_Resume.pdf',
  resumeFileName: 'Palak_Patel_Resume.pdf',
  heroImage: '/src/assets/images/hero_designer_portrait_1796712888950.jpg',
  aboutImage: '/src/assets/images/about_studio_workspace_1796712890454.jpg',
  socials: {
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    behance: 'https://www.behance.net',
    dribbble: 'https://dribbble.com',
  },
  metrics: [
    { value: '6+ Yrs', label: 'Creative & Growth Experience' },
    { value: '85+', label: 'Brand & Digital Launches' },
    { value: '+148%', label: 'Average Client ROAS Lift' },
    { value: '4.9/5', label: 'Client Retention Rating' },
  ],
};

export const ABOUT_CONTENT = {
  intro:
    'I am a multidisciplinary Graphic Designer, UI/UX Designer, and Digital Marketing Specialist with over six years of experience bridging visual craft and measurable commercial growth.',
  creativeApproach:
    'Every pixel and campaign begins with audience clarity. Rather than separating aesthetic direction from performance data, I prototype design systems alongside customer acquisition funnels so brand stories look distinctive and convert consistently.',
  passion:
    'I care deeply about typography, thoughtful user journeys, cohesive brand identities, and data-backed digital storytelling across web, social, and paid media.',
  strategyBridge:
    'By pairing Figma and Adobe Creative Cloud execution with Google Ads, Meta Business Suite, SEO, and email automation, I deliver end-to-end creative solutions that turn first impressions into loyal customers.',
  highlights: [
    { title: 'Design-to-Conversion Alignment', detail: 'Landing pages, ad creatives, and email journeys engineered as a unified funnel.' },
    { title: 'Cross-Platform Fluency', detail: 'Seamless handoff from brand identity guidelines to responsive UI systems and paid campaigns.' },
  ],
};

export const DESIGN_SKILLS: SkillItem[] = [
  {
    name: 'Graphic Design',
    level: 95,
    summary: 'Print collateral, editorial layouts, typography systems, and visual storytelling.',
    iconName: 'PenTool',
  },
  {
    name: 'UI/UX Design',
    level: 92,
    summary: 'User flows, wireframes, design systems, and high-fidelity interactive prototypes.',
    iconName: 'Layers',
  },
  {
    name: 'Website Design',
    level: 90,
    summary: 'Conversion-focused landing pages, responsive layouts, and brand storefronts.',
    iconName: 'Monitor',
  },
  {
    name: 'Branding & Identity',
    level: 94,
    summary: 'Logo suites, color architecture, brand guidelines, and packaging direction.',
    iconName: 'Compass',
  },
  {
    name: 'Social Media Creatives',
    level: 96,
    summary: 'Scroll-stopping carousels, reel covers, motion graphics, and feed systems.',
    iconName: 'LayoutGrid',
  },
  {
    name: 'Banner & Poster Design',
    level: 93,
    summary: 'Display ad sets, event key visuals, exhibition posters, and OOH print assets.',
    iconName: 'Image',
  },
];

export const MARKETING_SKILLS: SkillItem[] = [
  {
    name: 'Social Media Marketing',
    level: 94,
    summary: 'Organic growth calendars, community positioning, and multi-channel storytelling.',
    iconName: 'Share2',
  },
  {
    name: 'Instagram & Facebook Marketing',
    level: 95,
    summary: 'Full-funnel Meta creative testing, audience segmentation, and retargeting flows.',
    iconName: 'TrendingUp',
  },
  {
    name: 'Google Ads',
    level: 89,
    summary: 'Search, Display, and Performance Max campaigns tuned for lower CPA.',
    iconName: 'Target',
  },
  {
    name: 'SEO',
    level: 88,
    summary: 'On-page architecture, keyword intent mapping, and technical content optimization.',
    iconName: 'Search',
  },
  {
    name: 'Email Marketing',
    level: 91,
    summary: 'Lifecycle drip sequences, responsive newsletter design, and A/B subject testing.',
    iconName: 'Mail',
  },
  {
    name: 'WhatsApp Marketing',
    level: 90,
    summary: 'Automated broadcast journeys, catalog promos, and high-retention CRM flows.',
    iconName: 'MessageSquare',
  },
  {
    name: 'Content Creation',
    level: 93,
    summary: 'Campaign copywriting, short-form video direction, and visual hook scripting.',
    iconName: 'Film',
  },
  {
    name: 'Campaign Planning',
    level: 92,
    summary: 'Quarter-long launch roadmaps, budget allocation, and attribution reporting.',
    iconName: 'BarChart3',
  },
];

export const TOOLS_AND_SOFTWARE: ToolItem[] = [
  { id: 'photoshop', name: 'Adobe Photoshop', category: 'Design', proficiency: 'Expert' },
  { id: 'illustrator', name: 'Adobe Illustrator', category: 'Design', proficiency: 'Expert' },
  { id: 'premiere', name: 'Adobe Premiere Pro', category: 'Design', proficiency: 'Advanced' },
  { id: 'canva', name: 'Canva', category: 'Design', proficiency: 'Expert' },
  { id: 'figma', name: 'Figma', category: 'Design', proficiency: 'Expert' },
  { id: 'ga4', name: 'Google Analytics', category: 'Analytics', proficiency: 'Advanced' },
  { id: 'google-ads', name: 'Google Ads', category: 'Marketing', proficiency: 'Advanced' },
  { id: 'meta-suite', name: 'Meta Business Suite', category: 'Marketing', proficiency: 'Expert' },
  { id: 'zoho', name: 'Zoho Campaigns', category: 'Marketing', proficiency: 'Advanced' },
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Graphic Design',
  'UI/UX Design',
  'Social Media Design',
  'Branding',
  'Website Design',
  'Digital Marketing',
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'botanical-harmony-branding',
    title: 'Botanical Harmony Skincare Brand & Packaging',
    category: 'Branding',
    secondaryCategories: ['Graphic Design'],
    client: 'Botanical Harmony Apothecary',
    year: '2026',
    role: 'Lead Brand & Packaging Designer',
    shortDescription:
      'Complete visual identity, custom botanical emblem, and embossed luxury packaging suite for a clean-beauty launch.',
    imageUrl: '/src/assets/images/project_branding_velora_1796712891257.jpg',
    objectives: [
      'Position a direct-to-consumer botanical skincare line for luxury retail and online discovery.',
      'Build a tactile packaging architecture that stands out in flat-lay social photography and shelf displays.',
    ],
    approach:
      'Crafted an organic line-art crest in Adobe Illustrator paired with understated serif typography, deep plum foil accents, and frosted glass vessel specifications.',
    deliverables: [
      'Brand Strategy & Identity Guidelines',
      'Custom Monogram & Botanical Crest',
      '3-SKU Carton & Frosted Bottle Packaging',
      'Retail Lookbook & Launch Collateral',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    results: [
      { label: 'Retail Pre-Orders', value: '+210%', context: 'Exceeded Q1 launch target in 45 days' },
      { label: 'Brand Recall Score', value: '88%', context: 'Post-launch customer survey' },
      { label: 'Repeat Purchase Rate', value: '41%', context: 'Within first 90 days' },
    ],
  },
  {
    id: 'pulsemetrics-uiux',
    title: 'PulseMetrics Analytics Web & Mobile UI/UX',
    category: 'UI/UX Design',
    secondaryCategories: ['Website Design'],
    client: 'PulseMetrics SaaS',
    year: '2026',
    role: 'Senior UI/UX Designer',
    shortDescription:
      'Responsive analytics dashboard and companion mobile app engineered to simplify multi-channel revenue reporting.',
    imageUrl: '/src/assets/images/project_uiux_fintech_1796712891921.jpg',
    objectives: [
      'Reduce onboarding friction for marketing teams evaluating cross-channel attribution.',
      'Unify desktop analytics density with glanceable mobile KPI summaries.',
    ],
    approach:
      'Conducted 14 stakeholder usability interviews, restructured information architecture in Figma, and built a token-driven component library with high-contrast violet states.',
    deliverables: [
      'User Research & Journey Mapping',
      'Figma Design System (120+ Components)',
      'Desktop Web App & iOS Companion Screens',
      'Interactive Prototype & Dev Handoff',
    ],
    tools: ['Figma', 'Google Analytics', 'Adobe Illustrator'],
    results: [
      { label: 'Onboarding Completion', value: '+64%', context: 'From signup to first live report' },
      { label: 'Task Time Reduction', value: '-42%', context: 'Average weekly report assembly' },
      { label: 'Trial-to-Paid Conversion', value: '19.4%', context: 'Up from 11.2% prior quarter' },
    ],
  },
  {
    id: 'nomad-coffee-social',
    title: 'Nomad Coffee Co. Social Media & Launch Campaign',
    category: 'Social Media Design',
    secondaryCategories: ['Digital Marketing', 'Branding'],
    client: 'Nomad Coffee Roasters',
    year: '2025',
    role: 'Creative Strategist & Social Designer',
    shortDescription:
      'Cohesive Instagram grid system, origin storytelling cards, and paid Meta launch creatives for an artisan coffee brand.',
    imageUrl: '/src/assets/images/project_social_campaign_1796712891985.jpg',
    objectives: [
      'Grow direct online coffee subscription signups through organic social and Meta paid ads.',
      'Translate single-origin tasting notes into crisp, shareable visual templates.',
    ],
    approach:
      'Produced a 90-day content calendar pairing tactile print origin cards with cohesive Instagram carousel templates, short-form reel edits, and lookalike ad testing.',
    deliverables: [
      '90-Day Content & Editorial Calendar',
      'Instagram Carousel & Reel Template Kit',
      'Printed Origin Tasting Cards & Lookbook',
      'Meta Business Suite Ad Funnel Setup',
    ],
    tools: ['Adobe Photoshop', 'Adobe Premiere Pro', 'Canva', 'Meta Business Suite'],
    results: [
      { label: 'Subscription Revenue', value: '+165%', context: 'First 4 months post-rebrand' },
      { label: 'Paid Ad ROAS', value: '4.2x', context: 'Across Meta conversion campaigns' },
      { label: 'Organic Engagement', value: '+240%', context: 'Monthly saves & shares' },
    ],
  },
  {
    id: 'visuelle-ordnung-posters',
    title: 'Visuelle Ordnung Swiss Poster Exhibition Series',
    category: 'Graphic Design',
    secondaryCategories: ['Branding'],
    client: 'Kunsthalle Design Collective',
    year: '2025',
    role: 'Graphic & Exhibition Designer',
    shortDescription:
      'Five-part modernist Swiss typographic poster series and exhibition wayfinding crafted in bold geometric grids.',
    imageUrl: '/src/assets/images/project_graphic_editorial_1796712893201.jpg',
    objectives: [
      'Create a memorable visual anchor for an annual European architectural typography exhibition.',
      'Adapt modular poster geometry seamlessly across print billboards and digital event promos.',
    ],
    approach:
      'Constructed a strict 12-column mathematical grid in Adobe Illustrator using deep obsidian and violet ink pairings to command visual attention from gallery distance.',
    deliverables: [
      '5 Large-Format Archival Exhibition Posters',
      'Exhibition Catalog Cover & Typography System',
      'Event Banner & Outdoor Wayfinding Kit',
      'Digital Event Invitation Suite',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    results: [
      { label: 'Exhibition Attendance', value: '14,200+', context: 'Highest turnout in 5 years' },
      { label: 'Print Edition Sold Out', value: '100%', context: '500 numbered poster sets' },
      { label: 'Design Press Features', value: '7', context: 'International editorial spotlights' },
    ],
  },
  {
    id: 'atelier-lumiere-website',
    title: 'Atelier Lumière Architectural Storefront Website',
    category: 'Website Design',
    secondaryCategories: ['UI/UX Design'],
    client: 'Atelier Lumière Lighting',
    year: '2025',
    role: 'Web Designer & Conversion Strategist',
    shortDescription:
      'High-converting editorial e-commerce website architecture featuring lookbook navigation, specification drawers, and fast checkout.',
    customVisualType: 'website-editorial',
    objectives: [
      'Modernize a legacy product catalog into an editorial digital showroom for interior architects.',
      'Improve organic search rankings and mobile add-to-cart completion rates.',
    ],
    approach:
      'Designed an uncluttered desktop-first layout with generous breathing room, technical specification tables, SEO-structured product pages, and sticky mobile inquiry triggers.',
    deliverables: [
      'Responsive Web UI Design (Desktop & Mobile)',
      'SEO Information Architecture & Wireframes',
      'Product Specification Comparison Module',
      'Conversion Rate Optimization Audit',
    ],
    tools: ['Figma', 'Google Analytics', 'Adobe Photoshop'],
    results: [
      { label: 'Mobile Conversion Rate', value: '+52%', context: 'Within 60 days of launch' },
      { label: 'Organic Search Traffic', value: '+118%', context: 'Via technical SEO overhaul' },
      { label: 'Trade Quote Inquiries', value: '3.1x', context: 'Qualified B2B architect leads' },
    ],
  },
  {
    id: 'meridian-growth-campaign',
    title: 'Meridian Wellness Omnichannel Growth Campaign',
    category: 'Digital Marketing',
    secondaryCategories: ['Social Media Design'],
    client: 'Meridian Holistic Health',
    year: '2026',
    role: 'Digital Marketing Lead',
    shortDescription:
      'Full-funnel Google Ads, Meta retargeting, Zoho email nurture, and WhatsApp retention engine driving recurring bookings.',
    customVisualType: 'marketing-funnel',
    objectives: [
      'Lower customer acquisition cost while scaling monthly studio and telehealth bookings.',
      'Re-engage dormant subscribers using segmented email and WhatsApp automation.',
    ],
    approach:
      'Restructured Google Search intent keywords, launched dynamic Meta video ads, and built a 5-step Zoho Campaigns + WhatsApp reminder flow linked to GA4 conversion goals.',
    deliverables: [
      'Google Search & Performance Max Structure',
      'Meta Retargeting Video & Carousel Ad Suite',
      'Zoho Campaigns Automated Welcome Flow',
      'WhatsApp Broadcast & Appointment Funnel',
    ],
    tools: ['Google Ads', 'Meta Business Suite', 'Google Analytics', 'Zoho Campaigns'],
    results: [
      { label: 'Cost Per Acquisition', value: '-38%', context: 'Across Search & Meta channels' },
      { label: 'Email & WhatsApp Revenue', value: '34%', context: 'Share of monthly recurring sales' },
      { label: 'Qualified Leads / Month', value: '+185%', context: 'Measured in GA4 over 6 months' },
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Creative Designer & Digital Marketing Lead',
    company: 'Kinetix Digital Studio',
    location: 'Bengaluru (Hybrid)',
    duration: 'Jan 2024 — Present',
    type: 'Full-time',
    responsibilities: [
      'Lead brand identity, UI/UX web design, and integrated growth campaigns for 18+ D2C and B2B technology clients.',
      'Direct paid acquisition strategy across Google Ads and Meta Business Suite alongside organic SEO and Zoho email automation.',
      'Mentor a cross-functional pod of 3 junior graphic designers and 2 performance marketers from brief to launch.',
    ],
    achievements: [
      'Delivered an average 148% ROAS improvement across top 10 retainer accounts in 2025.',
      'Redesigned flagship SaaS client onboarding flows in Figma, cutting drop-off by 42%.',
      'Built standardized Canva and Illustrator social template libraries reducing creative turnaround by 50%.',
    ],
  },
  {
    id: 'exp-2',
    role: 'UI/UX & Brand Marketing Specialist',
    company: 'Veridian Commerce Group',
    location: 'Mumbai',
    duration: 'Mar 2022 — Dec 2023',
    type: 'Full-time',
    responsibilities: [
      'Designed responsive e-commerce storefronts, promotional banners, packaging updates, and seasonal campaign landing pages.',
      'Managed Instagram & Facebook paid creatives, WhatsApp retention broadcasts, and monthly Google Analytics performance audits.',
      'Collaborated with copywriters and developers to ship weekly A/B landing page experiments.',
    ],
    achievements: [
      'Scaled Instagram organic reach from 45K to 290K monthly views within 11 months.',
      'Launched automated WhatsApp and Zoho Campaigns cart-recovery flows generating 28% incremental monthly revenue.',
      'Increased landing page conversion rates from 2.1% to 4.3% through UX hierarchy refinements.',
    ],
  },
  {
    id: 'exp-3',
    role: 'Graphic Designer & Social Media Executive',
    company: 'Studio Palette Collective',
    location: 'Pune',
    duration: 'Jun 2020 — Feb 2022',
    type: 'Full-time',
    responsibilities: [
      'Created print brochures, exhibition posters, social media carousels, and short-form promotional videos in Premiere Pro.',
      'Developed cohesive visual identities and brand stylebooks for emerging hospitality and lifestyle startups.',
      'Scheduled and analyzed social content calendars across Instagram, LinkedIn, and Facebook.',
    ],
    achievements: [
      'Authored complete brand guidelines for 14 regional consumer brands with 100% client retention.',
      'Produced high-engagement reel and poster campaigns driving 3x event ticket registrations.',
    ],
  },
];

export const EDUCATION_QUALIFICATIONS: CredentialItem[] = [
  {
    id: 'edu-1',
    title: 'Bachelor of Design (B.Des) in Communication Design',
    institution: 'National Institute of Creative Arts & Design',
    year: '2016 — 2020',
    credentialNote: 'First Class with Distinction · Focus on Typography, Brand Systems & Digital Media',
  },
  {
    id: 'edu-2',
    title: 'Post-Graduate Diploma in Digital Marketing Strategy',
    institution: 'Xavier Institute of Management & Media',
    year: '2021',
    credentialNote: 'Top 5% Cohort · Capstone in Full-Funnel Paid Acquisition & Analytics',
  },
];

export const PROFESSIONAL_CERTIFICATIONS: CredentialItem[] = [
  {
    id: 'cert-1',
    title: 'Google Ads Search & Display Certification',
    institution: 'Google Skillshop',
    year: '2025',
    credentialNote: 'Verified Credential · Campaign Bidding, Keyword Intent & Conversion Tracking',
  },
  {
    id: 'cert-2',
    title: 'Google Analytics 4 (GA4) Individual Qualification',
    institution: 'Google Digital Academy',
    year: '2025',
    credentialNote: 'Event Modeling, Attribution Paths & Audience Insights',
  },
  {
    id: 'cert-3',
    title: 'Meta Certified Digital Marketing Associate',
    institution: 'Meta Blueprint',
    year: '2024',
    credentialNote: 'Instagram & Facebook Ads Manager, Pixel Attribution & Creative Testing',
  },
];

export const DESIGN_COURSES: CredentialItem[] = [
  {
    id: 'dc-1',
    title: 'Google UX Design Professional Certificate',
    institution: 'Coursera / Google',
    year: '2023',
    credentialNote: 'End-to-End Wireframing, Usability Testing & Responsive Figma Systems',
  },
  {
    id: 'dc-2',
    title: 'Advanced Typography & Editorial Grid Systems',
    institution: 'Type@Cooper Workshop Series',
    year: '2022',
    credentialNote: 'Swiss Grid Architecture, Packaging Hierarchy & Brand Type Pairing',
  },
];

export const MARKETING_COURSES: CredentialItem[] = [
  {
    id: 'mc-1',
    title: 'Technical SEO & Content Growth Mastery',
    institution: 'Semrush Academy',
    year: '2024',
    credentialNote: 'Search Intent Clustering, On-Page Optimization & Organic Authority',
  },
  {
    id: 'mc-2',
    title: 'Lifecycle Email & WhatsApp CRM Automation',
    institution: 'HubSpot & Zoho Academy',
    year: '2024',
    credentialNote: 'Behavioral Drip Sequences, Deliverability & Retention Funnels',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-graphic',
    number: '01',
    title: 'Graphic Design',
    description:
      'Editorial print layouts, campaign posters, packaging collateral, and high-impact marketing visuals tailored to your brand voice.',
    iconName: 'PenTool',
    deliverables: ['Posters, Flyers & Event Collateral', 'Print & Packaging Artwork', 'Pitch Decks & Brand Brochures'],
    idealFor: 'Brands preparing product launches, trade events, or tactile print campaigns.',
    timeline: '1–2 Weeks',
  },
  {
    id: 'srv-uiux',
    number: '02',
    title: 'UI/UX Design',
    description:
      'Research-backed user flows, interactive Figma prototypes, and scalable design systems built for clarity and product adoption.',
    iconName: 'Layers',
    deliverables: ['User Flows & Wireframes', 'Figma Component Library', 'Interactive Prototypes & Handoff'],
    idealFor: 'SaaS startups, mobile apps, and digital teams improving product usability.',
    timeline: '2–5 Weeks',
  },
  {
    id: 'srv-web',
    number: '03',
    title: 'Website Design',
    description:
      'Modern, responsive, SEO-ready websites and high-converting landing pages engineered to turn visitors into qualified leads.',
    iconName: 'Monitor',
    deliverables: ['Responsive Desktop & Mobile UI', 'Conversion Landing Pages', 'SEO Page Hierarchy & Speed Spec'],
    idealFor: 'Growing businesses, personal brands, and D2C storefronts.',
    timeline: '2–4 Weeks',
  },
  {
    id: 'srv-social-mgmt',
    number: '04',
    title: 'Social Media Management',
    description:
      'End-to-end content calendars, scroll-stopping grid design, short-form reel direction, and consistent audience engagement.',
    iconName: 'Share2',
    deliverables: ['Monthly Content Calendar', 'Custom Carousels & Reel Covers', 'Hashtag & Growth Analytics'],
    idealFor: 'Lifestyle, wellness, hospitality, and founder-led brands.',
    timeline: 'Monthly Retainer',
  },
  {
    id: 'srv-digital-mkt',
    number: '05',
    title: 'Digital Marketing',
    description:
      'Full-funnel growth roadmaps unifying SEO, paid search, landing page optimization, and analytics attribution.',
    iconName: 'BarChart3',
    deliverables: ['Channel Strategy & Funnel Audit', 'Google Ads & SEO Roadmaps', 'GA4 Conversion Dashboards'],
    idealFor: 'Companies seeking predictable pipeline growth and lower acquisition cost.',
    timeline: 'Monthly / Quarterly',
  },
  {
    id: 'srv-branding',
    number: '06',
    title: 'Branding & Logo Design',
    description:
      'Distinctive logo marks, typography pairings, color systems, and comprehensive brand guidelines that command lasting trust.',
    iconName: 'Compass',
    deliverables: ['Primary & Secondary Logo Suite', 'Color & Typography Architecture', 'Comprehensive Brand Book'],
    idealFor: 'New ventures and established businesses ready for an elevated rebrand.',
    timeline: '2–3 Weeks',
  },
  {
    id: 'srv-social-ads',
    number: '07',
    title: 'Social Media Advertising',
    description:
      'Targeted Instagram, Facebook, and Google ad campaigns combining thumb-stopping creative testing with disciplined ROAS optimization.',
    iconName: 'Target',
    deliverables: ['Ad Creative & Copy Variations', 'Meta & Google Campaign Setup', 'Weekly Split-Test Reporting'],
    idealFor: 'E-commerce brands and service providers scaling paid customer acquisition.',
    timeline: 'Monthly Management',
  },
  {
    id: 'srv-email-wa',
    number: '08',
    title: 'Email & WhatsApp Marketing',
    description:
      'Automated Zoho Campaigns sequences, high-open newsletters, and WhatsApp retention workflows that maximize repeat revenue.',
    iconName: 'Mail',
    deliverables: ['Welcome & Cart Recovery Flows', 'Responsive HTML Email Templates', 'WhatsApp Broadcast Strategy'],
    idealFor: 'Businesses turning one-time buyers into high-LTV repeat customers.',
    timeline: '1–2 Weeks Setup',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Rohan Malhotra',
    role: 'Founder & CEO',
    company: 'PulseMetrics SaaS',
    initials: 'RM',
    avatarBg: 'bg-violet-700',
    rating: 5,
    quote:
      'Before working with Palak, our analytics product looked fragmented and trial users dropped off before connecting data. Her Figma redesign and landing page strategy lifted trial-to-paid conversion from 11% to over 19% in one quarter.',
    outcomeMetric: '+64% Onboarding Completion',
  },
  {
    id: 'test-2',
    name: 'Ananya Sharma',
    role: 'Brand Director',
    company: 'Botanical Harmony',
    initials: 'AS',
    avatarBg: 'bg-zinc-900',
    rating: 5,
    quote:
      'Palak brought rare clarity to both our luxury skincare packaging and our launch marketing plan. Every bottle, retail box, and Instagram ad felt cohesive—and our Q1 pre-orders doubled past our forecast.',
    outcomeMetric: '+210% Launch Pre-Orders',
  },
  {
    id: 'test-3',
    name: 'David Mercer',
    role: 'Head of Growth',
    company: 'Nomad Coffee Co.',
    initials: 'DM',
    avatarBg: 'bg-violet-900',
    rating: 5,
    quote:
      'Most creatives only hand over static visuals; Palak built our entire social visual language alongside Meta ad testing and Zoho email nurture flows. Within four months we hit a consistent 4.2x ROAS.',
    outcomeMetric: '4.2x Paid Campaign ROAS',
  },
  {
    id: 'test-4',
    name: 'Priya Nair',
    role: 'Managing Partner',
    company: 'Meridian Holistic Health',
    initials: 'PN',
    avatarBg: 'bg-zinc-800',
    rating: 5,
    quote:
      'Combining Google Search ads with WhatsApp appointment reminders transformed our patient pipeline. Palak cut our cost per acquisition by 38% while elevating our brand look across every touchpoint.',
    outcomeMetric: '-38% Cost Per Acquisition',
  },
];
