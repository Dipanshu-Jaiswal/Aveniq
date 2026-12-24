import { Link } from 'react-router-dom';
import { brand, footerLinks } from '../../constants/content';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo-link" aria-label={`${brand.name} — Home`}>
              <Logo size="md" variant="dark" />
            </Link>
            <p>{brand.summary}</p>
          </div>

          <div>
            <h3 className="footer-heading">Studio</h3>
            <ul className="footer-list">
              {footerLinks.studio.map((item) => (
                <li key={item.label}>
                  <Link to={item.hash ? `/${item.hash}` : item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-list">
              {footerLinks.connect.map((item) => (
                <li key={item.label}>
                  {'href' in item && item.href ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    <Link to={item.hash ? `/${item.hash}` : item.to ?? '/'}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact details</h3>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li>
                <span>{brand.phone}</span>
              </li>
              <li>
                <span>{brand.location}</span>
              </li>
              <li>
                <span>{brand.availability}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {brand.name}. All rights reserved.
          </span>
          <span>Placeholder contact details &amp; concept demos — replace before launch.</span>
        </div>
      </div>
    </footer>
  );
}
