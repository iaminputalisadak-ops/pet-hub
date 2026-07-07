import { Link } from 'react-router-dom';
import { footerColumns, socialLinks } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>About Pet Hub Online</h3>
          <p>
            We help pet owners make confident choices with honest reviews,
            expert guides, and the best deals on pet products.
          </p>
          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerColumns).map(([key, column]) => (
          <div key={key}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Pet Hub Online. All rights reserved.</p>
          <p className="affiliate-note">
            As an Amazon Associate, PetHub Online earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
