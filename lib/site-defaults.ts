export interface GlobalContent {
  siteAlertEnabled: boolean;
  siteAlertText: string;
  brandFirst: string;
  brandSecond: string;
  footerTagline: string;
  footerCopyright: string;
  contactEmail: string;
  linkedinUrl: string;
  behanceUrl: string;
  adsOfTheWorldUrl: string;
  ogImage: string;
}

export interface HomeContent {
  heroEyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  heroLead: string;
  heroSupportLine: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  heroPortraitSrc: string;
  heroPortraitAlt: string;
  heroPortraitCaption: string;
  heroFooterLeft: string;
  heroFooterRight: string;
  stats: { value: string; label: string }[];
  careerEyebrow: string;
  careerTitleLine1: string;
  careerTitleAccent: string;
  careerIntro: string;
  careerPhotoSrc: string;
  careerPhotoAlt: string;
  careerPhotoCaption: string;
  careerCopyLarge: string;
  careerCurrentRoles: { period: string; company: string; role: string }[];
  careerFacts: { number: string; text: string }[];
  careerCtaLabel: string;
  workEyebrow: string;
  workTitleLine1: string;
  workTitleAccent: string;
  workIntro: string;
  workCtaLabel: string;
  craftEyebrow: string;
  craftTitleLine1: string;
  craftTitleAccent: string;
  craftLead: string;
  craftCtaLabel: string;
  craftPhotoSrc: string;
  craftPhotoAlt: string;
  brandsEyebrow: string;
  brandsTitleLine1: string;
  brandsTitleAccent: string;
  brandsIntro: string;
  brandsCaption: string;
  brandsCtaLabel: string;
  processEyebrow: string;
  processTitleLine1: string;
  processTitleAccent: string;
  processSteps: { num: string; title: string; body: string }[];
  testimonialEyebrow: string;
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialLinkLabel: string;
  testimonialFootnote: string;
  endCtaEyebrow: string;
  endCtaTitleLine1: string;
  endCtaTitleAccent: string;
  endCtaLead: string;
  endCtaButtonLabel: string;
}

export interface WorkPageContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  lead: string;
  featuredEyebrow: string;
  featuredTitle: string;
  featuredIntro: string;
  archiveEyebrow: string;
  archiveTitleLine1: string;
  archiveTitleAccent: string;
  archiveIntro: string;
  searchPlaceholder: string;
  emptyMessage: string;
}

export interface AboutContent {
  heroEyebrow: string;
  heroLine1: string;
  heroAccent: string;
  heroLine3: string;
  heroLead: string;
  introEyebrow: string;
  introTitleBefore: string;
  introTitleAccent: string;
  introTitleAfter: string;
  introLargeParagraph: string;
  introParagraphs: string[];
  introPhotoSrc: string;
  introPhotoAlt: string;
  introPhotoCaption: string;
  bringEyebrow: string;
  bringTitleLine1: string;
  bringTitleAccent: string;
  bringIntro: string;
  leadershipProofs: { label: string; title: string; body: string }[];
  stagePhotoSrc: string;
  stagePhotoAlt: string;
  stagePhotoCaption: string;
  practiceEyebrow: string;
  practiceTitleLine1: string;
  practiceTitleAccent: string;
  proofPoints: { value: string; label: string }[];
  proofFineprint: string;
  careerMiniEyebrow: string;
  careerMiniTitleLine1: string;
  careerMiniTitleAccent: string;
  careerMiniIntro: string;
  careerMiniCards: { period: string; company: string; title: string; desc: string; href: string }[];
  educationEyebrow: string;
  educationTitleLine1: string;
  educationTitleAccent: string;
  educationIntro: string;
  educationList: { year: string; degree: string; school: string }[];
  testimonialEyebrow: string;
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialFootnote: string;
  endCtaEyebrow: string;
  endCtaTitleLine1: string;
  endCtaTitleAccent: string;
  endCtaLead: string;
}

export interface ExperiencePageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  snapshotEyebrow: string;
  snapshotTitleLine1: string;
  snapshotTitleAccent: string;
  snapshotIntro: string;
  snapshotCards: { label: string; name: string; body: string }[];
  timelineEyebrow: string;
  timelineTitleLine1: string;
  timelineTitleAccent: string;
  timelineIntro: string;
  timelineFineprint: string;
  actionEyebrow: string;
  actionTitleLine1: string;
  actionTitleAccent: string;
  actionCopyLarge: string;
  actionCtaLabel: string;
  actionPhotoSrc: string;
  actionPhotoAlt: string;
  actionPhotoCaption: string;
}

export interface ExpertisePageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  capabilities: { num: string; title: string; body: string }[];
  ctaLabel: string;
}

export interface InsightsPageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  insights: { num: string; title: string; body: string; caption: string }[];
}

export interface ContactPageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  directEyebrow: string;
  directTitleLine1: string;
  directTitleAccent: string;
  directLead: string;
  formHelpText: string;
  opportunityOptions: string[];
}

export interface PrivacyPageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  sectionHeading: string;
  paragraphs: string[];
}

export interface ManagedBrandItem {
  name: string;
  domain: string;
  logoUrl?: string;
  wide?: boolean;
  showOnHome?: boolean;
}

export interface ManagedBrandGroup {
  groupName: string;
  homeGroupName?: string;
  brands: ManagedBrandItem[];
}

export interface BrandsPageContent {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroLead: string;
  caption: string;
  groups: ManagedBrandGroup[];
}

export const DEFAULT_GLOBAL: GlobalContent = {
  siteAlertEnabled: true,
  siteAlertText:
    'PRIVATE PORTFOLIO REVIEW — proposals and restricted visuals require clearance before public launch',
  brandFirst: 'MICHAEL',
  brandSecond: 'MEDHAT',
  footerTagline: 'Creative leadership · Strategy · Experiences',
  footerCopyright:
    '© 2026 Michael Medhat · Private working prototype · Brand marks belong to their respective owners. All project credits remain with original teams. No public approval or project outcomes are inferred.',
  contactEmail: 'micamedhat@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/michaelmedhat/',
  behanceUrl: 'https://www.behance.net/michael_me4580',
  adsOfTheWorldUrl: 'https://www.adsoftheworld.com/campaigns?search=michael%20medhat',
  ogImage: '',
};

export const DEFAULT_HOME: HomeContent = {
  heroEyebrow: 'MICHAEL MEDHAT · REGIONAL CREATIVE STRATEGY CONSULTANT',
  heroLine1: 'THINK.',
  heroLine2: 'LEAD.',
  heroLine3: 'CREATE.',
  heroLead:
    'I advise ambitious brands and leadership teams on turning business complexity into clear strategy, compelling creative platforms and experiences that move people to act.',
  heroSupportLine:
    '10+ years · Egypt, Saudi Arabia & UAE · Healthcare, automotive, tourism & consumer brands',
  heroPrimaryCtaLabel: 'EXPLORE SELECTED WORK ↗',
  heroPrimaryCtaHref: '/work',
  heroSecondaryCtaLabel: 'EXPLORE MY EXPERIENCE ↗',
  heroSecondaryCtaHref: '/experience',
  heroPortraitSrc: '/assets/hero-olive-original-v7.webp',
  heroPortraitAlt:
    'Michael Medhat seated in an olive sweatshirt — original user-supplied portrait, precisely isolated without changing his face or body',
  heroPortraitCaption: 'CREATIVITY MEETS DIRECTION / 2026',
  heroFooterLeft: 'CAIRO · EGYPT / GCC & REGIONAL PROJECTS',
  heroFooterRight: 'SCROLL TO EXPLORE ↓',
  stats: [
    { value: '10+', label: 'Years building brands' },
    { value: '3', label: 'Core regional markets' },
    { value: '16', label: 'Detailed case studies' },
    { value: '84', label: 'Archive entries reviewed' },
  ],
  careerEyebrow: 'CAREER / THE LEADERSHIP BEHIND THE IDEAS',
  careerTitleLine1: 'I built my career',
  careerTitleAccent: 'from the work up.',
  careerIntro:
    'From graphic design to running creative teams and developing regional platforms. The craft still matters; the ability to lead the whole picture matters more.',
  careerPhotoSrc: '/assets/leadership-stage-original.webp',
  careerPhotoAlt: 'Michael Medhat presenting on stage in a user-supplied photograph',
  careerPhotoCaption: 'LEADING THE CONVERSATION · ON STAGE',
  careerCopyLarge:
    'I combine strategic consulting, senior creative leadership and hands-on design judgment. My value is in connecting the right insight, the right team and the right execution—without losing sight of the business objective.',
  careerCurrentRoles: [
    { period: 'MAR 2025 — NOW', company: 'ADWIA', role: 'Brand Communication Manager' },
    { period: 'NOV 2024 — NOW', company: 'Promovision', role: 'Regional Creative Director' },
    {
      period: 'NOV 2024 — NOW · PART-TIME',
      company: 'Innovation Dynamics',
      role: 'Regional Executive Creative Director',
    },
  ],
  careerFacts: [
    { number: '≈10', text: 'creatives led at BrandMark' },
    { number: '6', text: 'specialists led at TAMAV' },
  ],
  careerCtaLabel: 'ALL COMPANIES & EXPERIENCE ↗',
  workEyebrow: '01 / CASE STUDIES',
  workTitleLine1: 'Ideas with',
  workTitleAccent: 'direction.',
  workIntro:
    'Detailed storytelling from automotive, healthcare and brand experiences. Each project has its own page, visual gallery and credited status.',
  workCtaLabel: 'ALL PROJECTS & CASE STUDIES ↗',
  craftEyebrow: '02 / BEHIND THE WORK',
  craftTitleLine1: 'Creative craft.',
  craftTitleAccent: 'Executive perspective.',
  craftLead:
    'Art direction evolved into strategic creative leadership, from finding the insight to shaping the story, building the team and guiding the experience.',
  craftCtaLabel: 'MY CAPABILITIES ↗',
  craftPhotoSrc: '/assets/michael-original-photo.webp',
  craftPhotoAlt: 'Michael Medhat sitting in an olive sweatshirt in a creative studio',
  brandsEyebrow: '03 / BRANDS & EXPERIENCE',
  brandsTitleLine1: 'Across',
  brandsTitleAccent: 'industries.',
  brandsIntro:
    'Experience developed with multidisciplinary teams for healthcare, automotive, consumer and destination brands.',
  brandsCaption:
    'Brand marks are retrieved from their official domains through a favicon service. Attribution does not imply direct contract or endorsement; work may have been delivered through agencies.',
  brandsCtaLabel: 'EXPLORE ALL BRANDS ↗',
  processEyebrow: '04 / HOW I WORK',
  processTitleLine1: 'One idea.',
  processTitleAccent: 'Many disciplines.',
  processSteps: [
    {
      num: '01',
      title: 'Understand',
      body: 'Find the real business and communication challenge beneath the brief.',
    },
    {
      num: '02',
      title: 'Connect',
      body: 'Link insights, audiences and brand purpose in one strategic thought.',
    },
    {
      num: '03',
      title: 'Create',
      body: 'Turn a strong concept into a coherent visual and content universe.',
    },
    {
      num: '04',
      title: 'Lead',
      body: 'Guide teams, executions and audience touchpoints with precision.',
    },
  ],
  testimonialEyebrow: '05 / LINKEDIN RECOMMENDATION',
  testimonialQuote:
    'Michael has the passion, creativity, and leadership qualities that you want for your team.',
  testimonialAuthor: 'Mina Medhat · Public recommendation excerpt on LinkedIn.',
  testimonialLinkLabel: 'View original profile ↗',
  testimonialFootnote: 'Excerpt shortened for clarity. No additional testimonials are fabricated.',
  endCtaEyebrow: 'YOUR NEXT CHALLENGE',
  endCtaTitleLine1: "Let's build something",
  endCtaTitleAccent: 'meaningful.',
  endCtaLead: 'Brand projects, integrated experiences or executive creative opportunities.',
  endCtaButtonLabel: 'START A CONVERSATION ↗',
};

export const DEFAULT_WORK: WorkPageContent = {
  eyebrow: 'SELECTED WORK',
  titleLine1: 'The work.',
  titleAccent: 'All of it.',
  lead: '16 detailed creative narratives and 84 additional portfolio entries — all clickable, searchable and part of the same website.',
  featuredEyebrow: '01 / FEATURED',
  featuredTitle: 'Deep dives.',
  featuredIntro:
    'High-context case studies, using presentation visuals and published campaign artwork where available.',
  archiveEyebrow: '02 / PROJECT LIBRARY',
  archiveTitleLine1: 'Explore the',
  archiveTitleAccent: 'archive.',
  archiveIntro:
    'Original personal portfolio, Behance, Ads of the World and internal project titles — kept with source and status information.',
  searchPlaceholder: 'Search brands, campaigns, concepts…',
  emptyMessage: 'No projects match your search. Try another category.',
};

export const DEFAULT_ABOUT: AboutContent = {
  heroEyebrow: 'PERSONAL STORY / REGIONAL CREATIVE LEADERSHIP',
  heroLine1: 'Creative instincts.',
  heroAccent: 'Business perspective.',
  heroLine3: 'Leadership that connects both.',
  heroLead:
    'I work as a creative strategy consultant and regional creative advisor—helping brands, organizations and leadership teams make better decisions about what to say, how to say it and how to turn it into impact.',
  introEyebrow: 'THE PERSON BEHIND THE WORK',
  introTitleBefore: 'From mastering',
  introTitleAccent: 'the craft',
  introTitleAfter: ' to leading the bigger picture.',
  introLargeParagraph:
    'I began my career close to the work: exploring visual ideas, mastering art direction, shaping campaign narratives and learning what makes communication immediately understandable. That craft-first foundation still informs the way I approach every challenge.',
  introParagraphs: [
    'Over the past decade, my role expanded from developing ideas to building teams, advising decision-makers and connecting brand strategy with integrated creative execution. I have led teams, directed multi-market creative work and partnered with organizations in Egypt, Saudi Arabia, the UAE and beyond.',
    "Today, I bring a consultant's perspective to every engagement. I focus on the commercial problem before the campaign, the audience truth before the visual, and the operating model behind the execution. I help teams identify where to concentrate effort, develop a compelling creative territory, and carry it consistently across content, digital, film, live experiences and brand environments.",
    "What I offer is not a collection of isolated creative services. It's a way of connecting business objectives, people, creative ideas and practical delivery—while helping the individuals and teams involved do stronger work.",
  ],
  introPhotoSrc: '/assets/editorial-cafe-original.webp',
  introPhotoAlt:
    'Michael Medhat in a café with a portfolio of creative work — original photo supplied for this site',
  introPhotoCaption: 'THE CREATIVE MIND · THE BUSINESS LENS',
  bringEyebrow: 'WHAT I BRING',
  bringTitleLine1: 'A leader who sees',
  bringTitleAccent: 'the whole system.',
  bringIntro:
    'Business understanding, craft and the ability to make diverse specialists work toward the same creative ambition.',
  leadershipProofs: [
    {
      label: '01 / STRATEGY',
      title: 'I go beyond the brief.',
      body: 'Translate stakeholder expectations and audience insight into a clear communication challenge and an ownable creative direction.',
    },
    {
      label: '02 / LEADERSHIP',
      title: 'I build the team behind the idea.',
      body: 'Set standards, mentor creative talent and connect art, copy, content, digital, motion, 3D and production disciplines.',
    },
    {
      label: '03 / HEALTHCARE',
      title: 'I make complexity understandable.',
      body: 'Develop creative systems for scientific narratives, disease awareness, HCP engagement and regulated brand communication.',
    },
    {
      label: '04 / EXECUTION',
      title: 'I protect the idea all the way through.',
      body: 'Guide the translation of concepts into content, activations, events, experiences and the details audiences actually encounter.',
    },
  ],
  stagePhotoSrc: '/assets/leadership-stage-original.webp',
  stagePhotoAlt:
    'Michael Medhat presenting a growth strategy, from a photo supplied for the site',
  stagePhotoCaption: 'ON STAGE · PRESENTATION & CREATIVE LEADERSHIP',
  practiceEyebrow: 'EVIDENCE, NOT ADJECTIVES',
  practiceTitleLine1: 'Leadership',
  practiceTitleAccent: 'in practice.',
  proofPoints: [
    { value: '≈10', label: 'creative specialists led at BrandMark' },
    { value: '6', label: 'art, copy and 3D specialists led at TAMAV' },
    { value: '3', label: 'core markets: Egypt, Saudi Arabia and UAE' },
    { value: '15', label: 'campaign publications listed in my current CV' },
  ],
  proofFineprint:
    'Figures are drawn from the supplied CV. They are team sizes, geographic experience and publication counts—not unverified business results or awards.',
  careerMiniEyebrow: "WHERE I'VE WORKED",
  careerMiniTitleLine1: 'From graphic designer',
  careerMiniTitleAccent: 'to regional leader.',
  careerMiniIntro:
    'More than a list of job titles: each stage added a capability that shapes how I lead today.',
  careerMiniCards: [
    {
      period: '2025 — PRESENT',
      company: 'ADWIA',
      title: 'Brand Communication Manager',
      desc: 'In-house healthcare communication',
      href: '/experience#role-adwia',
    },
    {
      period: '2024 — PRESENT',
      company: 'Promovision',
      title: 'Regional Creative Director',
      desc: 'Cross-market campaigns and experiences',
      href: '/experience#role-promovision',
    },
    {
      period: '2024 — PRESENT',
      company: 'Innovation Dynamics',
      title: 'Regional Executive Creative Director · Part-time',
      desc: 'Experiential and spatial creativity',
      href: '/experience#role-innovation-dynamics',
    },
    {
      period: '2023 — 2024',
      company: 'InterMark Network',
      title: 'Regional Executive Creative Director',
      desc: 'Multi-market creative leadership',
      href: '/experience#role-intermark-network',
    },
  ],
  educationEyebrow: 'EDUCATION & DEVELOPMENT',
  educationTitleLine1: 'Craft. Strategy.',
  educationTitleAccent: 'Continuous learning.',
  educationIntro:
    'Creative leadership is built on practice, supported by marketing knowledge and an ongoing interest in how technologies reshape communication and production.',
  educationList: [
    {
      year: 'IN PROGRESS',
      degree: 'Doctor of Business Administration (DBA), Marketing',
      school: 'RB College, United Kingdom · Expected 2027 per CV',
    },
    {
      year: '2022',
      degree: 'Master of Business Administration (MBA), Marketing',
      school: 'RB College, United Kingdom',
    },
    { year: '2018', degree: 'Digital Marketing Diploma', school: 'Cairo University, Egypt' },
    { year: '2012', degree: 'Bachelor of Commerce', school: 'Ain Shams University, Egypt' },
    {
      year: 'PROFESSIONAL DEVELOPMENT',
      degree:
        'LinkedIn Certified Marketing Insider (2025) · Cairo AD School (2019) · Russian Culture Center (2012)',
      school: 'Marketing strategy, creative dynamics and graphic design',
    },
  ],
  testimonialEyebrow: "A PROFESSIONAL'S PERSPECTIVE",
  testimonialQuote:
    'Michael has the passion, creativity, and leadership qualities that you want for your team.',
  testimonialAuthor: 'Mina Medhat · Public LinkedIn recommendation excerpt.',
  testimonialFootnote:
    'Only the previously verified excerpt is included; no additional recommendations are invented.',
  endCtaEyebrow: 'THE NEXT CONVERSATION',
  endCtaTitleLine1: "Let's put",
  endCtaTitleAccent: 'the thinking to work.',
  endCtaLead: 'For brand projects, creative partnerships and senior leadership opportunities.',
};

export const DEFAULT_EXPERIENCE: ExperiencePageContent = {
  heroEyebrow: 'THE CAREER BEHIND THE WORK',
  heroTitleLine1: 'Built in the craft.',
  heroTitleAccent: 'Proven in leadership.',
  heroLead:
    'My professional path began in hands-on creative craft and grew into regional leadership and strategic consultancy. Here is the experience that informs my advice—from building teams to guiding complex, integrated brand projects.',
  snapshotEyebrow: 'EXPERIENCE SNAPSHOT',
  snapshotTitleLine1: 'Three perspectives.',
  snapshotTitleAccent: 'One creative mindset.',
  snapshotIntro:
    "Agency leadership, organizational brand communication and experiential creative direction—each broadens the way I think about a client's challenge.",
  snapshotCards: [
    {
      label: 'IN-HOUSE',
      name: 'ADWIA',
      body: 'Communications that translate company values, priorities and culture into employee experiences.',
    },
    {
      label: 'REGIONAL AGENCY',
      name: 'Promovision',
      body: 'Multi-market campaigns, automotive storytelling, tourism, integrated communication and client pitches.',
    },
    {
      label: 'EXPERIENTIAL',
      name: 'Innovation Dynamics',
      body: 'Creative standards, spatial narratives and cross-discipline event experiences.',
    },
    {
      label: 'CRAFT TO LEADERSHIP',
      name: 'Earlier career',
      body: 'Team building, creative reviews, art direction, brand systems and campaign development.',
    },
  ],
  timelineEyebrow: 'CAREER TIMELINE · 2010–2026',
  timelineTitleLine1: 'Every chapter',
  timelineTitleAccent: 'built the next.',
  timelineIntro:
    'Regional creative-advisory and leadership engagements appear first, beginning with Promovision. Corporate and agency roles then follow through the earlier career. Titles and dates remain grounded in the supplied professional records.',
  timelineFineprint:
    'Career periods and responsibilities reflect the supplied integrated CV and historical portfolio. The 2010–2012 freelance period is drawn from the 2023 portfolio; its description is intentionally limited. Project associations represent work in the creative portfolio and should not imply sole authorship or completed implementation.',
  actionEyebrow: 'LEADERSHIP IN ACTION',
  actionTitleLine1: 'Closer to the brief.',
  actionTitleAccent: 'Closer to the team.',
  actionCopyLarge:
    'My value is in connecting disciplines, not separating them. I move between strategic conversations, campaign ideas, storyboards, on-stage presentations and creative review—with the same objective: make the work clearer and stronger.',
  actionCtaLabel: 'DISCUSS A COLLABORATION ↗',
  actionPhotoSrc: '/assets/creative-at-work-original.webp',
  actionPhotoAlt:
    'Top-down original photograph of Michael Medhat at a desk with sketches, creative work and color swatches',
  actionPhotoCaption: 'PROCESS & CRAFT · ORIGINAL PHOTO',
};

export const DEFAULT_EXPERTISE: ExpertisePageContent = {
  heroEyebrow: 'EXPERTISE',
  heroTitleLine1: 'Strategic thinking.',
  heroTitleAccent: 'Creative execution.',
  heroLead:
    'From the first brief to the final brand experience, leadership and craft should reinforce each other.',
  capabilities: [
    {
      num: '001',
      title: 'Creative Leadership',
      body: 'Creative direction, multidisciplinary team guidance, concept reviews and regional campaign leadership.',
    },
    {
      num: '002',
      title: 'Healthcare Communication',
      body: 'Complex medical narratives, HCP-focused activations, disease awareness and scientific experience design.',
    },
    {
      num: '003',
      title: 'Brand Strategy',
      body: 'Positioning, narrative systems, cross-market consistency, creative platforms and GTM thinking.',
    },
    {
      num: '004',
      title: 'Campaigns & Content',
      body: 'Integrated digital, social, film storyboards, editorial systems and outdoor communication.',
    },
    {
      num: '005',
      title: 'Experiential & Events',
      body: 'Visitor journeys, interactive screens, stage reveal systems, exhibitions and event communications.',
    },
    {
      num: '006',
      title: 'Creative Technology',
      body: 'AI-assisted ideation, motion/storyboarding workflows and interactive brand experiences.',
    },
  ],
  ctaLabel: 'EXPLORE CASE STUDIES ↗',
};

export const DEFAULT_INSIGHTS: InsightsPageContent = {
  heroEyebrow: 'INSIGHTS',
  heroTitleLine1: 'Thinking out',
  heroTitleAccent: 'loud.',
  heroLead:
    'Short perspectives on strategy, healthcare communication, the craft of creative direction, and regional storytelling.',
  insights: [
    {
      num: '01',
      title: 'Design the journey, not just the booth',
      body: 'How event communication changes when every station moves the audience along one connected narrative.',
      caption: 'BAXFENDY and event storytelling are internal proposal examples, not published results.',
    },
    {
      num: '02',
      title: 'Why creative leadership starts before the visual',
      body: 'The most effective conceptual work begins with a framing of the challenge, audience and intended action.',
      caption: 'Based on personal creative methodology, not a third-party claim.',
    },
    {
      num: '03',
      title: 'Regional relevance is a system, not an ornament',
      body: 'Omani heritage, Saudi tourism and GCC healthcare illustrate why local cultural insight belongs inside the idea.',
      caption: 'Examples describe the creative proposals documented in the portfolio.',
    },
  ],
};

export const DEFAULT_CONTACT: ContactPageContent = {
  heroEyebrow: 'CONTACT',
  heroTitleLine1: "Let's discuss",
  heroTitleAccent: "what's next.",
  heroLead:
    'New brand challenges, integrated projects, strategic partnerships or regional leadership opportunities.',
  directEyebrow: 'DIRECT CONTACT',
  directTitleLine1: 'Start the',
  directTitleAccent: 'conversation.',
  directLead:
    'Share your brief, challenge or opportunity. The form prepares a message in your email client; no data is sent to a hidden server.',
  formHelpText:
    'With the Node server your enquiry is stored securely on the server; when viewed as a standalone file or static host, your email application opens instead.',
  opportunityOptions: [
    'Project collaboration',
    'Creative leadership opportunity',
    'Speaking / advisory',
    'Other conversation',
  ],
};

export const DEFAULT_PRIVACY: PrivacyPageContent = {
  heroEyebrow: 'PRIVACY',
  heroTitleLine1: 'Your data,',
  heroTitleAccent: 'your choice.',
  heroLead: 'This is a private working website preview.',
  sectionHeading: 'Contact enquiries',
  paragraphs: [
    'When you submit the contact form through the optional website server, your name, email, company (optional), opportunity type and message are stored in a private file for responding to your request. The site may forward the enquiry to a configured private webhook. The supplied code does not include advertising trackers.',
    'When you open the static site directly, the form opens your email app rather than sending data to a website server.',
    'For access, correction or deletion requests, please contact micamedhat@gmail.com. Third-party links and brand favicon requests have their own privacy practices. This notice requires legal review prior to public publication.',
  ],
};

const HOME_BRAND_NAMES = new Set([
  'Sanofi',
  'AstraZeneca',
  'Pfizer',
  'Novartis',
  'Amgen',
  'GSK',
  'Nissan',
  'Infiniti',
  'Pepsi',
  'PepsiCo',
  'Fanta',
  'CR7 Footwear',
  'Saudi Tourism Authority',
  'Visit Saudi',
  'Dubai World Trade Centre',
  'TotalEnergies',
]);

const DEFAULT_LOGO_OVERRIDES: Record<string, { logoUrl: string; wide?: boolean }> = {
  'amgen.com': {
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amgen.svg',
    wide: true,
  },
  'jamjoompharma.com': { logoUrl: 'https://icon.horse/icon/jamjoompharma.com' },
  'spimaco.com.sa': { logoUrl: 'https://icon.horse/icon/spimaco.com.sa' },
  'visitsaudi.com': {
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Visit_Saudi_Logo.svg',
    wide: true,
  },
  'dwtc.com': { logoUrl: '/assets/brands/dwtc.png' },
  'totalenergies.com': {
    logoUrl: 'https://upload.wikimedia.org/wikipedia/fr/f/f7/Logo_TotalEnergies.svg',
    wide: true,
  },
  'sta.gov.sa': { logoUrl: '/assets/brands/sta.png' },
  'cr7footwear.com': {
    logoUrl: 'https://1000logos.net/wp-content/uploads/2019/05/Cristiano-Ronaldo-logo.jpg',
    wide: true,
  },
};

export function buildDefaultBrands(rawGroups: [string, [string, string][]][]): BrandsPageContent {
  return {
    heroEyebrow: 'BRANDS & MARKETS',
    heroTitleLine1: 'Experience with',
    heroTitleAccent: 'global brands.',
    heroLead:
      'Client and brand experience developed across agencies, teams and markets — categorized by industry.',
    caption:
      'Brand icons load from internet sources associated with company domains; exact full wordmark SVGs should be approved for publication. Listing brands does not imply endorsement, ongoing contracts or work delivered alone.',
    groups: rawGroups.map(([groupName, items]) => ({
      groupName,
      homeGroupName:
        groupName === 'Pharmaceutical & Healthcare' ? 'Healthcare & Life Sciences' : groupName,
      brands: items.map(([name, domain]) => {
        const ov = DEFAULT_LOGO_OVERRIDES[domain];
        return {
          name,
          domain,
          logoUrl: ov?.logoUrl ?? '',
          wide: ov?.wide ?? false,
          showOnHome: HOME_BRAND_NAMES.has(name),
        };
      }),
    })),
  };
}

export const DEFAULT_FEATURED_HOME_SLUGS = [
  'nissan-into-the-horizon',
  'nissan-patrol-75',
  'nissan-oman-billboard',
  'nissan-social-film',
  'nissan-anniversary-experience',
  'sanofi-one-pulse',
];
