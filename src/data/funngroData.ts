export interface PlatformStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  context: string;
}

export interface ProjectCategory {
  id: string;
  title: string;
  shortDesc: string;
  skills: string[];
  sampleDeliverable: string;
  iconName:
    | 'pen'
    | 'share'
    | 'palette'
    | 'video'
    | 'globe'
    | 'clipboard'
    | 'megaphone'
    | 'smartphone'
    | 'users'
    | 'graduation';
}

export interface TeenStory {
  id: string;
  name: string;
  ageOrTag?: string;
  location: string;
  quote: string;
  verifiedMetric: string;
  portraitUrl?: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PartnerBrand {
  name: string;
  sector: string;
}

export interface FeaturedPublication {
  id:
    | 'times-of-india'
    | 'the-daily-brunch'
    | 'entrackr'
    | 'business-news-week'
    | 'fm-live'
    | 'ibs-intelligence';
  name: string;
  tagline?: string;
}

export const FEATURED_IN_PUBLICATIONS: FeaturedPublication[] = [
  { id: 'times-of-india', name: 'The Times of India' },
  { id: 'the-daily-brunch', name: 'The Daily Brunch', tagline: 'Conversations That Inspire' },
  { id: 'entrackr', name: 'Entrackr' },
  { id: 'business-news-week', name: 'Business News Week' },
  { id: 'fm-live', name: 'FM Live.in', tagline: 'The Fact Maker' },
  { id: 'ibs-intelligence', name: 'IBS Intelligence', tagline: 'Global FinTech Perspectives' },
];

export const FUNNGRO_LINKS = {
  googlePlay: 'https://play.google.com/store/apps/details?id=com.wishbanc.funngro',
  appStore: 'https://apps.apple.com/in/app/funngro/id1579361075',
  sharkTankSearch: 'https://www.youtube.com/results?search_query=Funngro+Shark+Tank+India+Season+2',
  sharkTankEmbed: 'https://www.youtube-nocookie.com/embed/I0XgtabN8rI?rel=0',
  youtubeChannel: 'https://www.youtube.com/@funngro_India',
  instagram: 'https://www.instagram.com/fun.n.gro',
  linkedin: 'https://www.linkedin.com/company/funngro/',
  twitter: 'https://x.com/funngroofficial',
  facebook: 'https://www.facebook.com/funngro/',
  teenEmail: 'teenlancer@funngro.com',
  companyEmail: 'hello@funngro.com',
} as const;

export const FUNNGRO_ORGANIZATION = {
  legalName: 'Wishbanc Technologies Private Limited',
  brandName: 'Funngro',
  founders: 'Anik Jain & Payal Jain',
  address: '2105 Wing F, Fantasy Land, CTS No 1, Opp Majas Depot, Jogeshwari East, J.V. Link Road, Mumbai, Maharashtra 400060, India',
  sharkTankSummary:
    "Funngro's mission to connect young talent with real-world opportunities received national recognition on Shark Tank India Season 2, resulting in investment from Amit Jain (CarDekho) alongside support from Namita Thapar and subsequent backing by SucSEED Indovation.",
  sharkTankMilestones: [
    { label: 'Young Indians on Funngro', before: '40,000', after: '70 Lakh+' },
    { label: 'Brand Partners', before: '170', after: '5,000+' },
    { label: 'National Recognition', before: 'Season 2', after: 'Backed by SucSEED' },
  ],
} as const;

export const TEEN_STATS: PlatformStat[] = [
  {
    id: 'young-indians',
    target: 70,
    suffix: ' Lakh+',
    label: 'Young Indians',
    context: 'Ages 14–25 across India',
  },
  {
    id: 'brand-partners',
    target: 5000,
    suffix: '+',
    label: 'Brand Partners',
    context: 'Startups to national enterprises',
  },
  {
    id: 'live-projects',
    target: 1000,
    suffix: '+',
    label: 'Live Projects',
    context: 'Active brand opportunities',
  },
  {
    id: 'work-categories',
    target: 12,
    suffix: '+',
    label: 'Work Categories',
    context: 'Digital, creative & research',
  },
];

export const COMPANY_STATS: PlatformStat[] = [
  {
    id: 'brand-partners',
    target: 5000,
    suffix: '+',
    label: 'Brand Partners',
    context: 'Fintech, D2C, EdTech & FMCG',
  },
  {
    id: 'young-indians',
    target: 70,
    suffix: ' Lakh+',
    label: 'Young Indians',
    context: 'Verified youth network (14–25)',
  },
  {
    id: 'live-projects',
    target: 1000,
    suffix: '+',
    label: 'Live Projects',
    context: 'Running across Indian cities',
  },
  {
    id: 'work-categories',
    target: 12,
    suffix: '+',
    label: 'Work Categories',
    context: 'UGC, research, QA & promotions',
  },
];

export const TEEN_BENEFITS = [
  {
    id: 'earn',
    title: 'Earn Money',
    description:
      'Work on genuine brand opportunities and get rewarded for completed work via UPI or bank transfer.',
  },
  {
    id: 'skills',
    title: 'Learn New Skills',
    description:
      'Develop practical skills in digital marketing, content, design, and research through real-world projects.',
  },
  {
    id: 'portfolio',
    title: 'Build Your Portfolio',
    description:
      'Create a record of your verified brand experience, Groscore progress, and completed project milestones.',
  },
  {
    id: 'independence',
    title: 'Gain Independence',
    description:
      'Learn responsibility, client communication, and financial awareness while balancing school or college.',
  },
] as const;

export const TEEN_CATEGORIES: ProjectCategory[] = [
  {
    id: 'content-creation',
    title: 'Content Creation',
    shortDesc: 'Write crisp captions, product stories, short articles, or photo posts for brand briefs.',
    skills: ['Copywriting', 'Storytelling', 'Brand Voice'],
    sampleDeliverable: 'Product review post or short-form visual guide',
    iconName: 'pen',
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDesc: 'Help brands build relatable youth resonance through authentic social campaigns.',
    skills: ['Audience Trends', 'Engagement', 'Campaign Timing'],
    sampleDeliverable: 'Campaign share with verified link submission',
    iconName: 'share',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    shortDesc: 'Create clean social creatives, event posters, and digital visual assets from clear briefs.',
    skills: ['Visual Layout', 'Typography', 'Brand Guidelines'],
    sampleDeliverable: 'Instagram carousel or promotional banner pack',
    iconName: 'palette',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    shortDesc: 'Cut engaging vertical reels, product explainers, and creator clips using mobile or desktop tools.',
    skills: ['Pacing & Cuts', 'Subtitles', 'Audio Sync'],
    sampleDeliverable: '30-second vertical product reel',
    iconName: 'video',
  },
  {
    id: 'website-design',
    title: 'Website Design',
    shortDesc: 'Design landing page concepts, wireframes, and responsive UI feedback for digital teams.',
    skills: ['UI Structure', 'Responsive Layout', 'Usability'],
    sampleDeliverable: 'Clean landing page mockup or audit',
    iconName: 'globe',
  },
  {
    id: 'research-surveys',
    title: 'Research and Surveys',
    shortDesc: 'Share structured Gen-Z consumer insights and brand-tracker feedback with research partners.',
    skills: ['Structured Feedback', 'Observation', 'Accuracy'],
    sampleDeliverable: 'Completed demographic survey response',
    iconName: 'clipboard',
  },
  {
    id: 'brand-promotions',
    title: 'Brand Promotions',
    shortDesc: 'Spread awareness for vetted consumer apps, fintech products, and D2C launches.',
    skills: ['Communication', 'Peer Outreach', 'Brief Execution'],
    sampleDeliverable: 'Verified campaign promotion proof',
    iconName: 'megaphone',
  },
  {
    id: 'product-testing',
    title: 'Product Testing',
    shortDesc: 'Test new apps, features, or consumer samples and report honest usability observations.',
    skills: ['QA Testing', 'Bug Reporting', 'UX Critique'],
    sampleDeliverable: 'Structured usability feedback report',
    iconName: 'smartphone',
  },
  {
    id: 'referrals',
    title: 'Referrals',
    shortDesc: 'Introduce friends to useful apps and platforms they genuinely benefit from trying.',
    skills: ['Community Building', 'Trust', 'Networking'],
    sampleDeliverable: 'Verified peer onboarding milestone',
    iconName: 'users',
  },
  {
    id: 'campus-ambassador',
    title: 'Campus Ambassador Opportunities',
    shortDesc: 'Represent youth-first brands across your college community and student clubs.',
    skills: ['Leadership', 'Event Coordination', 'Public Speaking'],
    sampleDeliverable: 'Campus outreach activity summary',
    iconName: 'graduation',
  },
];

export const TEEN_STEPS = [
  {
    step: '01',
    title: 'Download the Funngro app',
    description: 'Install Funngro from Google Play or the Apple App Store and sign up free with OTP verification.',
  },
  {
    step: '02',
    title: 'Create your profile',
    description: 'Add your interests, strengths, and skills so the platform can surface relevant opportunities.',
  },
  {
    step: '03',
    title: 'Discover suitable projects',
    description: 'Browse live brand briefs and starter tasks aligned with your skills and schedule.',
  },
  {
    step: '04',
    title: 'Complete approved project requirements',
    description: 'Follow the brief carefully and submit required proof—such as links, creatives, or feedback.',
  },
  {
    step: '05',
    title: 'Receive your earnings',
    description: 'Once the brand verifies your submission, withdraw earnings seamlessly to UPI or your bank account.',
  },
] as const;

export const TEEN_STORIES: TeenStory[] = [
  {
    id: 'sarthak',
    name: 'Sarthak',
    ageOrTag: 'Age 16',
    location: 'Delhi',
    quote: "100 rejection emails. Never quit. Now I work with the founders on Funngro's product.",
    verifiedMetric: '₹3,90,000+ total earned',
    portraitUrl: '/src/assets/images/teen_creator_sarthak_1795753751205.jpg',
    initials: 'SA',
  },
  {
    id: 'anshika',
    name: 'Anshika',
    location: 'Haryana',
    quote: 'Thought earning apps were fake. First instant withdrawal changed everything.',
    verifiedMetric: '₹2,25,000+ total earned',
    portraitUrl: '/src/assets/images/teen_creator_anshika_1795753751014.jpg',
    initials: 'AN',
  },
  {
    id: 'ashwani',
    name: 'Ashwani',
    location: 'Delhi',
    quote: "Thought it was fake — turned out the mistake was mine. Now I've earned ₹66K+.",
    verifiedMetric: '₹66,000+ total earned',
    initials: 'AS',
  },
  {
    id: 'sayyam',
    name: 'Sayyam Mehta',
    location: 'Surat',
    quote: 'Joined unsure. First live meeting changed my path. Now I lead Clan Leaders.',
    verifiedMetric: '₹63,000+ total earned',
    initials: 'SM',
  },
  {
    id: 'yash-raj',
    name: 'Yash Raj Singh',
    location: 'West Bengal',
    quote: 'Bought a smartphone with my own money. Even gifted one to my mom.',
    verifiedMetric: '₹60,000+ total earned',
    initials: 'YR',
  },
  {
    id: 'ankush',
    name: 'Ankush Borana',
    location: 'Karnataka',
    quote: 'Discovered Funngro on Shark Tank India. Beginner to leader in a year.',
    verifiedMetric: '₹20,000+ · 160+ projects',
    initials: 'AB',
  },
];

export const TEEN_FAQS: FaqItem[] = [
  {
    id: 'what-is-funngro',
    question: 'What is Funngro?',
    answer:
      'Funngro (operated by Wishbanc Technologies Private Limited) is an Indian platform connecting teenagers and young adults aged 14 to 25 with real companies and brands for project-based work, skill building, and verified digital earnings.',
  },
  {
    id: 'how-teens-earn',
    question: 'How can teenagers earn money with Funngro?',
    answer:
      'After creating a profile on the Funngro app, young users explore live brand projects such as content creation, social promotions, surveys, product testing, design, and campus tasks. Once a submission meets the project brief and is approved by the brand, the reward is credited to the user’s Funngro wallet.',
  },
  {
    id: 'is-funngro-free',
    question: 'Is Funngro free to use?',
    answer:
      'Yes. Signing up and applying to brand projects on Funngro is completely free with zero upfront fees or investment required.',
  },
  {
    id: 'project-types',
    question: 'What types of projects are available?',
    answer:
      'Available categories vary by active brand campaigns and typically include content creation, social media marketing, graphic design, video editing, website/app testing, consumer surveys, brand promotions, referrals, and campus ambassador briefs.',
  },
  {
    id: 'how-to-start',
    question: 'How do I get started?',
    answer:
      'Download the Funngro app from Google Play or the Apple App Store, register with your mobile number via OTP, complete your profile, and start with starter or evaluation tasks to unlock more company briefs.',
  },
  {
    id: 'how-payments-work',
    question: 'How do payments work?',
    answer:
      'Once your project proof is reviewed and approved by the partner brand, earnings are added to your wallet and can be withdrawn via UPI or bank transfer. First payouts typically process within 24 hours, with repeat payouts often completing much faster.',
  },
  {
    id: 'work-while-studying',
    question: 'Can students work on projects while studying?',
    answer:
      'Yes. Projects on Funngro are flexible and remote, allowing school and college students across India to pick tasks that fit around classes, exams, and study schedules.',
  },
  {
    id: 'parental-requirements',
    question: 'Are parental or guardian requirements applicable?',
    answer:
      'Brand projects on Funngro are designed for youth aged 14 to 25. Users under 14 are limited to parent-assigned household chores or tasks inside the app, and minors are encouraged to involve a parent or guardian regarding account oversight and payout setup where applicable under Indian regulations.',
  },
];

export const VERIFIED_PARTNER_BRANDS: PartnerBrand[] = [
  { name: 'ICICI', sector: 'BFSI' },
  { name: 'Paytm', sector: 'Fintech' },
  { name: 'CarDekho', sector: 'Mobility' },
  { name: 'Kotak', sector: 'BFSI' },
  { name: 'Nielsen', sector: 'Research' },
  { name: 'Toluna', sector: 'Insights' },
  { name: 'Novio', sector: 'D2C' },
  { name: 'Lifelong', sector: 'D2C' },
  { name: 'LXME', sector: 'Fintech' },
  { name: 'Mpokket', sector: 'Fintech' },
];

export const BRAND_WALL_ROWS: [PartnerBrand[], PartnerBrand[]] = [
  [
    { name: 'ICICI', sector: 'BFSI' },
    { name: 'Novio', sector: 'D2C' },
    { name: 'Paytm', sector: 'Fintech' },
    { name: 'Toluna', sector: 'Research' },
    { name: 'CarDekho', sector: 'Mobility' },
    { name: 'Lifelong', sector: 'D2C' },
    { name: 'Kotak', sector: 'BFSI' },
  ],
  [
    { name: 'Nielsen', sector: 'Research' },
    { name: 'Mpokket', sector: 'Fintech' },
    { name: 'ICICI', sector: 'BFSI' },
    { name: 'CarDekho', sector: 'Mobility' },
    { name: 'LXME', sector: 'Fintech' },
    { name: 'Lifelong', sector: 'D2C' },
    { name: 'Toluna', sector: 'Research' },
  ],
];

export const COMPANY_BENEFITS = [
  {
    id: 'young-talent',
    title: 'Access Young Talent',
    description:
      'Connect with a pan-India network of 70 Lakh+ motivated young contributors aged 14–25 ready for digital execution.',
  },
  {
    id: 'fresh-perspectives',
    title: 'Fresh Perspectives',
    description:
      'Gather authentic ideas, content angles, and product feedback directly from the generation shaping tomorrow’s market.',
  },
  {
    id: 'flexible-engagement',
    title: 'Flexible Project-Based Engagement',
    description:
      'Scope specific campaign briefs, research rounds, or creative deliverables without rigid long-term hiring commitments.',
  },
  {
    id: 'youth-reach',
    title: 'Youth-Centric Brand Reach',
    description:
      'Build real engagement and organic recall among college students and Gen-Z consumers across metro, tier-2, and tier-3 cities.',
  },
] as const;

export const COMPANY_CATEGORIES: ProjectCategory[] = [
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDesc: 'Drive authentic peer discovery and social buzz with youth-created campaign shares.',
    skills: ['Peer Reach', 'Social Trends', 'Campaign Recall'],
    sampleDeliverable: 'Verified social campaign rollout',
    iconName: 'share',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    shortDesc: 'Source relatable UGC reels, posts, testimonials, and social assets tailored for Gen-Z audiences.',
    skills: ['UGC Reels', 'Copywriting', 'Visual Stories'],
    sampleDeliverable: 'Ready-to-publish creator asset pack',
    iconName: 'pen',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    shortDesc: 'Commission campaign banners, posters, carousels, and youth-first visual concepts.',
    skills: ['Social Creatives', 'Posters', 'Digital Assets'],
    sampleDeliverable: 'Multi-format brand creative suite',
    iconName: 'palette',
  },
  {
    id: 'video-production',
    title: 'Video Production',
    shortDesc: 'Produce vertical explainers, unboxing videos, and authentic creator-led video clips.',
    skills: ['Short-Form Video', 'Editing', 'Creator Voice'],
    sampleDeliverable: 'Edited short-form campaign videos',
    iconName: 'video',
  },
  {
    id: 'website-app-design',
    title: 'Website and App Design',
    shortDesc: 'Get fresh UI concepts, landing page feedback, and Gen-Z usability perspectives.',
    skills: ['UI Concepts', 'Flow Critique', 'Mobile UX'],
    sampleDeliverable: 'Annotated UX review & design concepts',
    iconName: 'globe',
  },
  {
    id: 'market-research',
    title: 'Market Research',
    shortDesc: 'Understand youth buying triggers, brand perception, and category habits across Indian cities.',
    skills: ['Cohort Targeting', 'Field Feedback', 'Trend Insights'],
    sampleDeliverable: 'Targeted youth market response dataset',
    iconName: 'clipboard',
  },
  {
    id: 'surveys-insights',
    title: 'Surveys and Consumer Insights',
    shortDesc: 'Run structured NPS, product-concept, and brand-tracker surveys with verified cohorts.',
    skills: ['NPS Studies', 'Brand Health', 'Demographic Mix'],
    sampleDeliverable: 'Structured survey insights report',
    iconName: 'clipboard',
  },
  {
    id: 'influencer-campus',
    title: 'Influencer and Campus Marketing',
    shortDesc: 'Activate micro-creators and college campus ambassadors for hyperlocal and student outreach.',
    skills: ['Nano Creators', 'College Presence', 'Peer Trust'],
    sampleDeliverable: 'Campus & creator activation campaign',
    iconName: 'graduation',
  },
  {
    id: 'product-testing',
    title: 'Product Testing',
    shortDesc: 'Validate pre-launch apps, onboarding flows, and D2C product samples with real target users.',
    skills: ['Real Devices', 'Bug Discovery', 'Sampling'],
    sampleDeliverable: 'QA bug log & user trial feedback',
    iconName: 'smartphone',
  },
  {
    id: 'brand-promotions',
    title: 'Brand Promotions',
    shortDesc: 'Run verified action-based promotions, app trials, and referral loops for consumer brands.',
    skills: ['Verified Actions', 'Product Trials', 'Peer Referrals'],
    sampleDeliverable: 'Proof-verified brand action campaign',
    iconName: 'megaphone',
  },
];

export const COMPANY_STEPS = [
  {
    step: '01',
    title: 'Post Your Project',
    description: 'Share your campaign goals, target cohort, required deliverables, and approval criteria.',
  },
  {
    step: '02',
    title: 'Connect With Talent',
    description: 'Funngro matches your brief with suitable young contributors across relevant cities and skills.',
  },
  {
    step: '03',
    title: 'Review Submissions',
    description: 'Evaluate submitted deliverables, links, or feedback directly against your project brief.',
  },
  {
    step: '04',
    title: 'Approve and Complete',
    description: 'Approve completed work and settle rewards seamlessly through Funngro’s managed payout process.',
  },
] as const;

export const COMPANY_USE_CASES = [
  {
    id: 'startups',
    audience: 'For Startups',
    headline: 'Move fast on content, design, research, and early user feedback.',
    summary:
      'Test product concepts, run pre-launch app QA on real Indian devices, build initial UGC libraries, and validate onboarding flows with young digital natives.',
    highlights: ['Product concept testing & QA', 'Early UGC & social asset packs', 'Peer referral experiments'],
  },
  {
    id: 'established-brands',
    audience: 'For Established Brands',
    headline: 'Run youth campaigns, consumer insights, and pan-India engagement.',
    summary:
      'Reach 14–25 consumers across metro and emerging cities with structured product sampling, brand-tracker surveys, and verified awareness drives.',
    highlights: ['Multi-city consumer surveys', 'Product sampling & trial feedback', 'Youth category education'],
  },
  {
    id: 'marketing-teams',
    audience: 'For Marketing Teams',
    headline: 'Scale creative production, social distribution, and campus reach.',
    summary:
      'Supplement your internal marketing calendar with brief-led creator videos, nano-influencer activations, and campus ambassador outreach.',
    highlights: ['Brief-led short video & reels', 'Campus ambassador execution', 'Action-verified promotions'],
  },
] as const;

export const REPRESENTATIVE_OUTCOMES = {
  disclosure:
    'Figures below reflect a representative fintech brand campaign on Funngro (brand name available under NDA on request). Outcomes vary by category, brief, and target cohort.',
  metrics: [
    { value: '₹38', label: 'Representative CPA', comparison: 'vs ₹95–150 industry range' },
    { value: '68%', label: 'Task Completion Rate', comparison: 'vs 8–12% typical industry' },
    { value: '100%', label: 'Action-Verified', comparison: 'Proof-checked human submissions' },
    { value: '3×', label: 'Repeat Campaigns', comparison: 'Same partner within 6 months' },
  ],
} as const;

export const COMPANY_FAQS: FaqItem[] = [
  {
    id: 'what-is-funngro-companies',
    question: 'What is Funngro for companies?',
    answer:
      'Funngro for Companies enables startups, consumer brands, and marketing teams to connect with over 70 Lakh+ young Indians (aged 14–25) for project-based digital execution, UGC creation, market research, product testing, and youth promotions.',
  },
  {
    id: 'how-companies-post',
    question: 'How can companies post projects?',
    answer:
      'You can submit your requirements using the Post a Project form on this page or email hello@funngro.com with your campaign objectives, target audience, and timeline. Our team helps structure the brief and match the right youth cohort.',
  },
  {
    id: 'what-projects-outsource',
    question: 'What kind of projects can businesses outsource?',
    answer:
      'Businesses run 12+ categories of projects including social media marketing, UGC content creation, graphic design, video editing, website/app UX feedback, consumer surveys, product sampling, QA testing, brand promotions, and campus marketing.',
  },
  {
    id: 'how-funngro-connects',
    question: 'How does Funngro connect companies with young talent?',
    answer:
      'Once your brief is live, Funngro surfaces the project to matching contributors based on location, age bracket, past Groscore reliability, and demonstrated skills.',
  },
  {
    id: 'approval-process',
    question: 'How does the project approval process work?',
    answer:
      'Contributors submit proof of work—such as creative files, published links, bug logs, or survey responses—aligned with your brief. Companies review submissions against clear deliverables before approving completion.',
  },
  {
    id: 'how-brands-collaborate',
    question: 'How can brands collaborate with Funngro?',
    answer:
      'Brands can run single test campaigns, multi-city sampling and insight waves, ongoing creator retainers, or campus ambassador programs across fintech, D2C, edtech, FMCG, and consumer internet verticals.',
  },
  {
    id: 'how-businesses-start',
    question: 'How can businesses get started?',
    answer:
      'Share a short note via our project brief form or write directly to hello@funngro.com. A Funngro specialist will reply with suggested cohort structure and campaign next steps.',
  },
];
