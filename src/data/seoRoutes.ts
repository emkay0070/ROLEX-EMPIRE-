import { AppRoute } from '../components/SiteLayout';

export const SITE_ORIGIN = 'https://rolex-empire.vercel.app';

export interface RouteSeoMeta {
  route: AppRoute;
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  jsonLd: Record<string, unknown>;
}

export const PRERENDER_ROUTES: AppRoute[] = [
  '/',
  '/play',
  '/how-to-play',
  '/about',
  '/privacy-policy',
  '/contact',
];

export const HYDRATE_ROUTES: AppRoute[] = [
  '/',
  '/how-to-play',
  '/about',
  '/privacy-policy',
  '/contact',
];

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    route: '/',
    title: 'Rolex Empire — 3D Ugandan Street-Food Simulation',
    description:
      'Cook authentic Ugandan Rolex in 3D at Kireka along Jinja Road. Grill chapatis, serve street customers, earn UGX, and grow your stall.',
    canonicalUrl: `${SITE_ORIGIN}/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: 'Rolex Empire',
      url: `${SITE_ORIGIN}/`,
      genre: 'Business Simulation',
      applicationCategory: 'Game',
      operatingSystem: 'Web Browser',
      description:
        'A 3D Ugandan street-food business simulation set in Kireka, Kampala. Prepare chapati and eggs, roll authentic Rolex, serve customers, earn UGX, and upgrade your stall.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  },
  '/how-to-play': {
    route: '/how-to-play',
    title: 'How to Play Rolex Empire — Cooking & Business Guide',
    description:
      'Master chapati grilling, egg mixing, Kampala Rolex recipes, customer patience, controls, and UGX stall upgrades in Rolex Empire.',
    canonicalUrl: `${SITE_ORIGIN}/how-to-play`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Cook and Serve a Ugandan Rolex in Rolex Empire',
      description:
        'Step-by-step instructions for grilling chapati, mixing eggs and vegetables, frying the omelette, wrapping in kraft paper, and serving customers.',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Grill the Chapati',
          text: 'Roll fresh dough and grill the chapati on the cast-iron tava until the gauge hits the 58% to 86% golden zone.',
        },
        {
          '@type': 'HowToStep',
          name: 'Crack Eggs and Choose Fillings',
          text: 'Crack 1 to 3 eggs into the mixing cup and chop the customer order ingredients such as red onion, tomato, cabbage, green pepper, beef, or avocado.',
        },
        {
          '@type': 'HowToStep',
          name: 'Fry Omelette and Combine',
          text: 'Pour the seasoned egg mixture onto the hot tava and press the chapati on top in the 62% to 88% sweet spot.',
        },
        {
          '@type': 'HowToStep',
          name: 'Roll in Kraft Paper and Serve',
          text: 'Roll the Rolex tight three times to wrap it in brown kraft paper, then deliver it to the matching waiting customer for UGX payment and tips.',
        },
      ],
    },
  },
  '/about': {
    route: '/about',
    title: 'About Rolex Empire — Ugandan Street-Food Story',
    description:
      'Explore the story behind Rolex Empire, authentic Ugandan Rolex street-food craft, the 3D Kireka Jinja Road setting, and Version 1.0 design.',
    canonicalUrl: `${SITE_ORIGIN}/about`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Rolex Empire',
      url: `${SITE_ORIGIN}/about`,
      description:
        'Original concept, cultural inspiration from Kampala street food, and Version 1.0 simulation design for Rolex Empire.',
    },
  },
  '/privacy-policy': {
    route: '/privacy-policy',
    title: 'Privacy Policy — Rolex Empire',
    description:
      'Read how Rolex Empire handles local browser saves (localStorage and IndexedDB), Google AdSense cookies, hosting logs, and player privacy.',
    canonicalUrl: `${SITE_ORIGIN}/privacy-policy`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy — Rolex Empire',
      url: `${SITE_ORIGIN}/privacy-policy`,
    },
  },
  '/contact': {
    route: '/contact',
    title: 'Contact Rolex Empire — Feedback, Support & Inquiries',
    description:
      'Get in touch with the Rolex Empire team for gameplay feedback, bug reports, Kampala recipe ideas, business inquiries, or privacy questions.',
    canonicalUrl: `${SITE_ORIGIN}/contact`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Rolex Empire',
      url: `${SITE_ORIGIN}/contact`,
    },
  },
  '/play': {
    route: '/play',
    title: 'Play Rolex Empire — 3D Kampala Street-Food Game',
    description:
      'Play Rolex Empire in 3D at Kireka along Jinja Road. Grill chapatis, crack eggs, chop fresh fillings, wrap hot Rolex in kraft paper, and serve.',
    canonicalUrl: `${SITE_ORIGIN}/play`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: 'Rolex Empire',
      url: `${SITE_ORIGIN}/play`,
      genre: 'Business Simulation',
      applicationCategory: 'Game',
      operatingSystem: 'Web Browser',
      description:
        'Interactive 3D Ugandan Rolex street-food simulation set at Kireka along the Kampala-Jinja Highway. Work 60-second shifts, serve street customers, earn UGX, and upgrade your stall.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  },
  '/owner': {
    route: '/owner',
    title: "Owner's Ledger — Rolex Empire",
    description: 'Local browser operations ledger and career analytics for Rolex Empire.',
    canonicalUrl: `${SITE_ORIGIN}/owner`,
    robots: 'noindex, nofollow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Owner's Ledger — Rolex Empire",
      url: `${SITE_ORIGIN}/owner`,
    },
  },
};
