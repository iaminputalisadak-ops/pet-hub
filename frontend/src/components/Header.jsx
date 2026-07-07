import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { navItems } from '../data/navigation';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="header">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={closeMenus}>
          <span className="logo-icon">🐾</span>
          <div>
            <strong>Pet Hub Online</strong>
            <small>Reviews • Best Deals • Pet Guides</small>
          </div>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          ☰
        </button>

        <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <div
              key={item.path}
              className="nav-item"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="nav-row">
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  onClick={closeMenus}
                  end={item.path === '/'}
                >
                  {item.label}
                </NavLink>
                {item.children && (
                  <button
                    className="dropdown-toggle"
                    aria-label={`Toggle ${item.label} submenu`}
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                  >
                    ▾
                  </button>
                )}
              </div>
              {item.children && (
                <div className={`dropdown ${openDropdown === item.label ? 'show' : ''}`}>
                  {item.children.map((child) => (
                    <Link key={child.path} to={child.path} onClick={closeMenus}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
