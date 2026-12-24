import { Outlet } from 'react-router-dom';
import Navbar from '../landing/Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import ScrollRestoration from './ScrollRestoration';

export default function Layout() {
  return (
    <>
      <ScrollRestoration />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
