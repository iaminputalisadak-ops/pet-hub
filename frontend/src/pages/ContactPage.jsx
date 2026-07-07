import { useState } from 'react';
import { api } from '../api/client';
import { useSeo } from '../hooks/useSeo';

export default function ContactPage() {
  useSeo({
    title: 'Contact Us',
    description:
      'Get in touch with Pet Hub Online. Send us your questions, feedback, or product suggestions and we aim to respond within 48 hours.',
  });

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const result = await api.submitContact(form);
      setStatus({ type: 'success', message: result.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have a question or suggestion? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status && (
              <p className={`form-status ${status.type}`}>{status.message}</p>
            )}
          </form>

          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              Whether you have a product suggestion, feedback on our guides,
              or a general enquiry, we're here to help UK pet owners find the
              best products for their companions.
            </p>
            <ul>
              <li>📧 General enquiries welcome</li>
              <li>🇬🇧 UK-focused pet product advice</li>
              <li>⏱ We aim to respond within 48 hours</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
