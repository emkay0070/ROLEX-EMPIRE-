import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { AppRoute } from './components/SiteLayout';
import { PRERENDER_ROUTES, ROUTE_SEO } from './data/seoRoutes';

export { PRERENDER_ROUTES, ROUTE_SEO };

export function renderRoute(route: AppRoute): string {
  return renderToString(
    <StrictMode>
      <App initialRoute={route} />
    </StrictMode>,
  );
}
