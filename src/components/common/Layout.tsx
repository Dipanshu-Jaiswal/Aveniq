import { Outlet } from 'react-router-dom';
import Navbar from '../landing/Navbar';
import BigWordmark from './BigWordmark';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import ScrollRestoration from './ScrollRestoration';

export default function Layout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-deep-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sand"
      >
        Skip to main content
      </a>
      <ScrollRestoration />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <BigWordmark word="AVENIQ" ariaLabel="Aveniq" />
      <Footer />
    </>
  );
}
