import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AppRoute, SiteLayout } from './components/SiteLayout';
import { ROUTE_SEO } from './data/seoRoutes';
import { HomePage } from './pages/HomePage';
import { HowToPlayPage } from './pages/HowToPlayPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ContactPage } from './pages/ContactPage';

const LazyGameView = lazy(() =>
  import('./components/GameView').then((mod) => ({ default: mod.GameView })),
);

const LazyOwnerDashboard = lazy(() =>
  import('./pages/OwnerDashboardPage').then((mod) => ({ default: mod.OwnerDashboardPage })),
);

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/play',
  '/owner',
  '/how-to-play',
  '/about',
  '/privacy-policy',
  '/contact',
]);

export function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (VALID_ROUTES.has(normalized as AppRoute)) {
    return normalized as AppRoute;
  }
  return '/';
}

interface AppProps {
  initialRoute?: AppRoute;
}

export default function App({ initialRoute }: AppProps) {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (initialRoute) return initialRoute;
    if (typeof window !== 'undefined') {
      return parseRoute(window.location.pathname);
    }
    return '/';
  });

  const navigate = useCallback((nextRoute: AppRoute) => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== nextRoute) {
        window.history.pushState({}, '', nextRoute);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute(nextRoute);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_SEO[route];
    document.title = meta.title;

    const fullUrl = window.location.origin + (route === '/' ? '/' : route);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = fullUrl;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:url"]', fullUrl);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = meta.robots;
  }, [route]);

  if (route === '/play') {
    return (
      <Suspense
        fallback={
          <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#14110f] text-[#f7f3eb] p-6">
            <p className="font-display text-2xl font-extrabold text-[#fcdc04]">Rolex Empire</p>
            <p className="text-sm text-[#c7bdb1] mt-2">
              Preparing your Kireka roadside stall...
            </p>
          </div>
        }
      >
        <LazyGameView onNavigate={navigate} />
      </Suspense>
    );
  }

  if (route === '/owner') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex flex-col items-center justify-center bg-[#14110f] text-[#f7f3eb] p-6">
            <p className="font-display text-2xl font-extrabold text-[#fcdc04]">Rolex Empire</p>
            <p className="text-sm text-[#c7bdb1] mt-2">Loading Owner Operations Ledger...</p>
          </div>
        }
      >
        <LazyOwnerDashboard onNavigate={navigate} />
      </Suspense>
    );
  }

  return (
    <SiteLayout currentRoute={route} onNavigate={navigate}>
      {route === '/' && <HomePage onNavigate={navigate} />}
      {route === '/how-to-play' && <HowToPlayPage onNavigate={navigate} />}
      {route === '/about' && <AboutPage onNavigate={navigate} />}
      {route === '/privacy-policy' && <PrivacyPolicyPage onNavigate={navigate} />}
      {route === '/contact' && <ContactPage />}
    </SiteLayout>
  );
}
