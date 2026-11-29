import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { parseRoute } from './App.tsx';
import { PRERENDER_ROUTES } from './data/seoRoutes';
import './index.css';

const rootEl = document.getElementById('root')!;
const currentRoute = parseRoute(window.location.pathname);
const isPrerenderedPage =
  rootEl.hasChildNodes() && PRERENDER_ROUTES.includes(currentRoute);

const appTree = (
  <StrictMode>
    <App initialRoute={currentRoute} />
  </StrictMode>
);

if (isPrerenderedPage) {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}
