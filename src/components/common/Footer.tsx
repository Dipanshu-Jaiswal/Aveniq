import { Link } from 'react-router-dom';
import { brand, footerLinks } from '../../constants/content';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-[clamp(40px,6vw,72px)] bg-ink pb-7 pt-[clamp(40px,6vw,64px)] text-sand">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 border-b border-sand/14 pb-9 min-[721px]:grid-cols-2 min-[981px]:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,0.8fr))_minmax(0,1fr)]">
          <div className="grid content-start gap-3">
            <Link
              to="/"
              className="inline-flex w-fit items-center rounded-[10px]"
              aria-label={`${brand.name} — Home`}
            >
              <Logo size="md" variant="dark" />
            </Link>
            <p className="max-w-[36ch] text-[0.9rem] text-sand/72">{brand.summary}</p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-lime">
              Studio
            </h3>
            <ul className="m-0 grid list-none gap-2 p-0">
              {footerLinks.studio.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.hash ? `/${item.hash}` : item.to}
                    className="text-[0.9rem] text-sand/78 transition-colors duration-200 hover:text-lime motion-reduce:transition-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-lime">
              Connect
            </h3>
            <ul className="m-0 grid list-none gap-2 p-0">
              {footerLinks.connect.map((item) => (
                <li key={item.label}>
                  {'href' in item && item.href ? (
                    <a
                      href={item.href}
                      className="text-[0.9rem] text-sand/78 transition-colors duration-200 hover:text-lime motion-reduce:transition-none"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.hash ? `/${item.hash}` : item.to ?? '/'}
                      className="text-[0.9rem] text-sand/78 transition-colors duration-200 hover:text-lime motion-reduce:transition-none"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-lime">
              Contact details
            </h3>
            <ul className="m-0 grid list-none gap-2 p-0">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="text-[0.9rem] text-sand/78 transition-colors duration-200 hover:text-lime motion-reduce:transition-none"
                >
                  {brand.email}
                </a>
              </li>
              <li>
                <span className="text-[0.9rem] text-sand/78">{brand.phone}</span>
              </li>
              <li>
                <span className="text-[0.9rem] text-sand/78">{brand.location}</span>
              </li>
              <li>
                <span className="text-[0.9rem] text-sand/78">{brand.availability}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-5 font-mono text-[0.76rem] text-sand/56">
          <span>
            © {year} {brand.name}. All rights reserved.
          </span>
          <span>Placeholder contact details — replace before launch.</span>
        </div>
      </div>
    </footer>
  );
}
