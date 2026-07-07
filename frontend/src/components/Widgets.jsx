import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const CONSENT_KEY = 'pethub_cookie_consent';

export function ScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const respond = (value) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Storage may be unavailable (private mode); dismiss gracefully.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-label="Cookie consent">
      <p>
        We use cookies to improve your experience and analyse site traffic. See our{' '}
        <a href="/cookie-policy">Cookie Policy</a>.
      </p>
      <div className="cookie-actions">
        <button className="btn btn-outline" onClick={() => respond('declined')}>
          Decline
        </button>
        <button className="btn btn-primary" onClick={() => respond('accepted')}>
          Accept
        </button>
      </div>
    </div>
  );
}
