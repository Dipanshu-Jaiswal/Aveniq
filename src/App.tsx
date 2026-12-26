import { Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Work from './pages/Work';
import Process from './pages/Process';
import Contact from './pages/Contact';
import {
  AiSolutionsPage,
  ProductEngineeringPage,
  WebPlatformsPage,
  CloudDevopsPage,
  ConsultingPage,
} from './lib/serviceRoutes';

export default function App() {
  return (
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
  );
}
