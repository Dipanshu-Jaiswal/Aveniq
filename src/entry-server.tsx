import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Work from './pages/Work';
import Process from './pages/Process';
import Contact from './pages/Contact';
import AiSolutionsPage from './pages/AiSolutionsPage';
import ProductEngineeringPage from './pages/ProductEngineeringPage';
import WebPlatformsPage from './pages/WebPlatformsPage';
import CloudDevopsPage from './pages/CloudDevopsPage';
import ConsultingPage from './pages/ConsultingPage';
import { getCanonicalUrl, getStructuredData, pageSeo, type PageSeo } from './constants/seo';
import { servicePageList } from './constants/servicePages';

const serviceSeoEntries: PageSeo[] = servicePageList.map((item) => ({
  path: item.path,
  title: item.seoTitle,
  description: item.seoDescription,
}));

export const routesToPrerender: PageSeo[] = [
  ...Object.values(pageSeo),
  ...serviceSeoEntries,
];

export function render(url: string) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/ai-solutions" element={<AiSolutionsPage />} />
            <Route path="services/product-engineering" element={<ProductEngineeringPage />} />
            <Route path="services/web-platforms" element={<WebPlatformsPage />} />
            <Route path="services/cloud-devops" element={<CloudDevopsPage />} />
            <Route path="services/consulting" element={<ConsultingPage />} />
            <Route path="work" element={<Work />} />
            <Route path="process" element={<Process />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </StaticRouter>
    </React.StrictMode>
  );

  const seo = routesToPrerender.find((entry) => entry.path === url) ?? pageSeo.home;
  const canonical = getCanonicalUrl(seo.path);
  const structuredData = getStructuredData(seo.path);

  return { html, seo, canonical, structuredData };
}
