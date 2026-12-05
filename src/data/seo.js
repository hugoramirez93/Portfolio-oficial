/**
 * Single source of truth for per-page SEO metadata.
 *
 * Consumed by:
 *  - the React app  -> `usePageMeta` (updates <head> on client-side navigation)
 *  - the build step -> `scripts/generate-seo.mjs` (writes per-route static HTML,
 *                       sitemap.xml and robots.txt so link previews and crawlers
 *                       get the right metadata without running JavaScript)
 *
 * Keep it free of imports/JSX so it can be loaded from plain Node.
 */

/** Public production URL. Update this one constant if the domain changes. */
export const SITE_URL = 'https://portfolio-oficial-roan.vercel.app'

/** Appended to the short `title` on every page except the home page. */
export const TITLE_SUFFIX = ' · Hugo Ramírez — Technical Support Specialist (L1/L2)'

export const SEO = {
  '/': {
    fullTitle: true,
    title: 'Hugo Ramírez — Technical Support Specialist (L1/L2) | Enterprise SaaS & CPQ',
    shareTitle: 'Technical Support Specialist (L1/L2) — Enterprise SaaS & CPQ',
    description:
      'Technical Support Specialist (L1/L2) with 4+ years across enterprise SaaS and CPQ platforms. 92% CSAT, 5-minute first response, 30+ incidents and RCAs documented. Bilingual English (C1) / Spanish. Open to US & EU hours.',
    image: '/og/home.png',
  },
  '/about': {
    title: 'About',
    shareTitle: 'About Hugo Ramírez — Support Engineer',
    description:
      'Technical Support Specialist (L1/L2) based in Cali, Colombia. How I approach support engineering, the languages I speak and my availability for US & EU hours.',
    image: '/og/about.png',
  },
  '/skills': {
    title: 'Skills & tools',
    shareTitle: 'Skills & tools — Support Engineering',
    description:
      'Support engineering toolkit: incident management, root-cause analysis, log analysis, SQL and SSO/OIDC, plus AI-assisted workflows with GitHub Copilot, ChatGPT, Gemini, Claude Code and OpenCode.',
    image: '/og/skills.png',
  },
  '/experience': {
    title: 'Experience',
    shareTitle: 'Experience — L1/L2 Technical Support',
    description:
      'Four years of L1/L2 technical support across enterprise SaaS and CPQ: high-volume bilingual support and deep incident work, sustaining 92% CSAT.',
    image: '/og/experience.png',
  },
  '/case-studies': {
    title: 'Case Studies',
    shareTitle: 'Case Studies — Incidents, root cause to fix',
    description:
      'Three production incidents investigated end to end: an SSO authentication failure after a Keycloak upgrade, a Dynamics CRM quote-creation failure and an expired TLS certificate outage, with root cause and prevention.',
    image: '/og/case-studies.png',
  },
  '/projects': {
    title: 'Projects',
    shareTitle: 'Projects — Front-end & JavaScript work',
    description:
      'Front-end and JavaScript projects: responsive interfaces, a streaming UI replica, a localStorage expense tracker, an OpenWeatherMap app and a landing page, with source code and live demos.',
    image: '/og/projects.png',
  },
  '/education': {
    title: 'Education',
    shareTitle: 'Education & verified certifications',
    description:
      'Systems Engineering degree in progress, government-certified full-stack bootcamps (Talento Tech and PONAO) and verified Coursera certifications from Meta and UC Davis.',
    image: '/og/education.png',
  },
}

/** Ordered list of indexable routes (drives sitemap.xml). */
export const INDEXABLE_ROUTES = Object.keys(SEO)
