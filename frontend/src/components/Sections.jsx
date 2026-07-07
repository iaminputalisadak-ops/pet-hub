import { useState } from 'react';
import { api } from '../api/client';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const result = await api.subscribeNewsletter(email);
      setStatus({ type: 'success', message: result.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter section">
      <div className="container newsletter-inner">
        <div>
          <h2>Get Pet Tips & Product Guides</h2>
          <p>
            Join our newsletter for the latest pet product reviews, buying guides,
            and expert pet care tips delivered to your inbox.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Subscribing...' : 'Subscribe Free'}
          </button>
          {status && (
            <p className={`form-status ${status.type}`}>{status.message}</p>
          )}
        </form>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs?.length) return null;

  return (
    <section className="faq section">
      <div className="container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={faq.id} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.question}
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBadges() {
  const badges = [
    { icon: '⭐', text: 'Expert Product Picks' },
    { icon: '🇬🇧', text: 'UK Pet Owner Approved' },
    { icon: '💪', text: 'Safe & Durable Products' },
    { icon: '🔄', text: 'Updated Weekly' },
  ];

  return (
    <div className="trust-badges">
      {badges.map((badge) => (
        <div key={badge.text} className="badge">
          <span>{badge.icon}</span>
          <span>{badge.text}</span>
        </div>
      ))}
    </div>
  );
}
