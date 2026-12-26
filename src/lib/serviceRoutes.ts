import { lazy } from 'react';

const loaders: Record<string, () => Promise<unknown>> = {
  '/services/ai-solutions': () => import('../pages/AiSolutionsPage'),
  '/services/product-engineering': () => import('../pages/ProductEngineeringPage'),
  '/services/web-platforms': () => import('../pages/WebPlatformsPage'),
  '/services/cloud-devops': () => import('../pages/CloudDevopsPage'),
  '/services/consulting': () => import('../pages/ConsultingPage'),
};

const preloaded = new Set<string>();

export function preloadServiceRoute(path: string): void {
  if (preloaded.has(path)) return;
  const loader = loaders[path];
  if (!loader) return;
  preloaded.add(path);
  loader().catch(() => {
    preloaded.delete(path);
  });
}

export const AiSolutionsPage = lazy(() => import('../pages/AiSolutionsPage'));
export const ProductEngineeringPage = lazy(() => import('../pages/ProductEngineeringPage'));
export const WebPlatformsPage = lazy(() => import('../pages/WebPlatformsPage'));
export const CloudDevopsPage = lazy(() => import('../pages/CloudDevopsPage'));
export const ConsultingPage = lazy(() => import('../pages/ConsultingPage'));
