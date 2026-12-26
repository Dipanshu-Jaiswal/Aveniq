import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Work from './pages/Work';
import Process from './pages/Process';
import Contact from './pages/Contact';

const AiSolutionsPage = lazy(() => import('./pages/AiSolutionsPage'));
const ProductEngineeringPage = lazy(() => import('./pages/ProductEngineeringPage'));
const WebPlatformsPage = lazy(() => import('./pages/WebPlatformsPage'));
const CloudDevopsPage = lazy(() => import('./pages/CloudDevopsPage'));
const ConsultingPage = lazy(() => import('./pages/ConsultingPage'));

function RouteFallback() {
  return (
    <div className="site-container py-20 text-center font-mono text-sm text-ink/60">
      Loading page...
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route
          path="services/ai-solutions"
          element={
            <Suspense fallback={<RouteFallback />}>
              <AiSolutionsPage />
            </Suspense>
          }
        />
        <Route
          path="services/product-engineering"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProductEngineeringPage />
            </Suspense>
          }
        />
        <Route
          path="services/web-platforms"
          element={
            <Suspense fallback={<RouteFallback />}>
              <WebPlatformsPage />
            </Suspense>
          }
        />
        <Route
          path="services/cloud-devops"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CloudDevopsPage />
            </Suspense>
          }
        />
        <Route
          path="services/consulting"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ConsultingPage />
            </Suspense>
          }
        />
        <Route path="work" element={<Work />} />
        <Route path="process" element={<Process />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
