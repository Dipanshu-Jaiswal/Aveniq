import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../landing/Navbar';
import BigWordmark from './BigWordmark';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import ScrollRestoration from './ScrollRestoration';

function RouteSkeleton() {
  return (
    <div
      className="site-container min-h-[82dvh] py-[clamp(40px,6vw,80px)]"
      role="status"
      aria-label="Loading page"
    >
      <div className="grid grid-cols-1 items-center gap-10 min-[981px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="grid gap-5">
          <div className="h-7 w-36 rounded-full bg-sand/85" />
          <div className="h-14 w-full max-w-[520px] rounded-2xl bg-sand/85" />
          <div className="h-14 w-3/4 max-w-[400px] rounded-2xl bg-sand/75" />
          <div className="h-5 w-full max-w-[460px] rounded-lg bg-sand/70" />
          <div className="h-5 w-2/3 max-w-[360px] rounded-lg bg-sand/65" />
          <div className="flex gap-3 pt-2">
            <div className="h-12 w-40 rounded-full bg-deep-green/20" />
            <div className="h-12 w-36 rounded-full bg-sand/80" />
          </div>
        </div>
        <div className="aspect-[4/3] w-full rounded-[24px] bg-sand/80" />
      </div>
    </div>
  );
}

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
      <main id="main-content" className="min-h-[82dvh]">
        <Suspense fallback={<RouteSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <BigWordmark word="AVENIQ" ariaLabel="Aveniq" />
      <Footer />
    </>
  );
}
