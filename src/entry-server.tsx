import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { getCanonicalUrl, getStructuredData, pageSeo, type PageSeo } from './constants/seo';

export const routesToPrerender: PageSeo[] = Object.values(pageSeo);

export function render(url: string) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );

  const seo = routesToPrerender.find((entry) => entry.path === url) ?? pageSeo.home;
  const canonical = getCanonicalUrl(seo.path);
  const structuredData = getStructuredData(seo.path);

  return { html, seo, canonical, structuredData };
}
