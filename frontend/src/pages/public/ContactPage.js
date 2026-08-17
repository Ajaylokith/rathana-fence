import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import { usePageSEO } from '../../utils/seo';
import '../../styles/public.css';

const CONTACT_INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Our Office',
    lines: ['20/20 Chettiyar Kovil North Street,', 'Kuttalam - 609801,', 'Tamil Nadu, India'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    title: 'Call Us',
    lines: ['+91 98423 82776', 'Mon–Sun: 9:00 AM – 10:00 PM'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: 'Email Us',
    lines: ['kingkesav@yahoo.com'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Working Hours',
    lines: ['Monday – Sunday', '9:00 AM – 10:00 PM'],
  },
];

const SERVICES_LIST = [
  'Chain-Link Fencing',
  'Ornamental Iron Fencing',
  'Wooden Privacy Fence',
  'Electric Security Fence',
  'Welded Mesh Panels',
  'Automated Gate Systems',
  'Fence Repair & Maintenance',
  'Other',
];

function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = '' }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`rf-reveal${visible ? ' rf-reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function FormInput({ label, id, name, type = 'text', placeholder, required, ...rest }) {
  return (
    <div className="rf-field">
      <label htmlFor={id} className="rf-field__label">
        {label} {required && <span className="rf-field__required">*</span>}
      </label>
      <input
        id={id}
        name={name || id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="rf-field__input"
        {...rest}
      />
    </div>
  );
}

function FormSelect({ label, id, name, children, required, ...rest }) {
  return (
    <div className="rf-field">
      <label htmlFor={id} className="rf-field__label">
        {label} {required && <span className="rf-field__required">*</span>}
      </label>
      <select id={id} name={name || id} required={required} className="rf-field__select" {...rest}>
        {children}
      </select>
    </div>
  );
}

function FormTextarea({ label, id, name, placeholder, required, ...rest }) {
  return (
    <div className="rf-field">
      <label htmlFor={id} className="rf-field__label">
        {label} {required && <span className="rf-field__required">*</span>}
      </label>
      <textarea
        id={id}
        name={name || id}
        placeholder={placeholder}
        required={required}
        rows={5}
        className="rf-field__textarea"
        {...rest}
      />
    </div>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  usePageSEO({
    title: 'Contact Us — Free Fencing Quote',
    description: 'Contact Rathna Fence at 20/20 Chettiyar Kovil North Street, Kuttalam - 609801. Call +91 98423 82776 or email kingkesav@yahoo.com.',
    path: '/contact',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    const form = e.target;
    const firstName = form['contact-firstname']?.value || form.firstName?.value || '';
    const lastName  = form['contact-lastname']?.value  || form.lastName?.value  || '';
    const email     = form['contact-email']?.value     || form.email?.value     || '';
    const phone     = form['contact-phone']?.value     || form.phone?.value     || '';
    const service   = form['contact-service']?.value   || form.service?.value   || '';
    const location  = form['contact-location']?.value  || form.location?.value  || '';
    const message   = form['contact-message']?.value   || form.message?.value   || '';

    const whatsappMessage = `*New Enquiry from Rathna Fence Website*\n\n` +
      `*Name:* ${firstName} ${lastName}\n` +
      `*Email:* ${email}\n` +
      `*Phone:* ${phone}\n` +
      `*Service:* ${service}\n` +
      `*Location:* ${location}\n` +
      `*Message:* ${message}`;

    const whatsappUrl = `https://wa.me/919842382776?text=${encodeURIComponent(whatsappMessage)}`;

    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank');
    }, 800);
  };

  return (
    <div className="public-site">
      <Navbar />

      <main id="main-content">
        <header className="rf-page-hero">
          <div className="rf-page-hero__orb rf-page-hero__orb--1" aria-hidden="true" />
          <div className="rf-page-hero__orb rf-page-hero__orb--2" aria-hidden="true" />
          <p className="rf-page-hero__eyebrow">Let's Talk</p>
          <h1 className="rf-page-hero__title">Contact Us</h1>
          <p className="rf-page-hero__desc">
            Have a project in mind? Reach out to us for a free consultation and personalised quote.
          </p>
        </header>

        <section className="rf-contact-info-section" aria-label="Contact information">
          <div className="rf-grid rf-grid--contact-info">
            {CONTACT_INFO.map((info, i) => (
              <FadeIn key={info.title} delay={i * 0.1}>
                <article className="rf-contact-card">
                  <div className="rf-contact-card__icon">{info.icon}</div>
                  <h2 className="rf-contact-card__title">{info.title}</h2>
                  {info.lines.map((line) => (
                    <p key={line} className="rf-card__text rf-card__text--sm">{line}</p>
                  ))}
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="rf-contact-section" aria-label="Contact form">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 32 }}>
            <FadeIn delay={0.05}>
              <div className="rf-form-card">
                <h2 className="rf-form-card__title">Send Us a Message</h2>
                <p className="rf-form-card__desc">
                  Fill in the form and tap Send Message to connect with us on WhatsApp immediately.
                </p>

                {submitted ? (
                  <div className="rf-form-success" role="status">
                    <div className="rf-form-success__icon" aria-hidden="true">✓</div>
                    <h3 className="rf-form-success__title">Redirecting to WhatsApp...</h3>
                    <p className="rf-form-success__text">
                      Thank you for reaching out! We are opening WhatsApp for contact +91 98423 82776.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rf-btn rf-btn--primary"
                      style={{ marginTop: 24 }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="rf-form" noValidate>
                    <div className="rf-form__row">
                      <FormInput label="First Name" id="contact-firstname" name="firstName" placeholder="John" required />
                      <FormInput label="Last Name" id="contact-lastname" name="lastName" placeholder="Doe" required />
                    </div>

                    <FormInput label="Email Address" id="contact-email" name="email" type="email" placeholder="john@example.com" required />
                    <FormInput label="Phone Number" id="contact-phone" name="phone" type="tel" placeholder="+91 98423 82776" />

                    <FormSelect label="Service Interested In" id="contact-service" name="service" required>
                      <option value="">— Select a service —</option>
                      {SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </FormSelect>

                    <FormInput
                      label="Project Location / Area"
                      id="contact-location"
                      name="location"
                      placeholder="e.g. Kuttalam, Tamil Nadu"
                    />

                    <FormTextarea
                      label="Project Details"
                      id="contact-message"
                      name="message"
                      placeholder="Tell us about your fencing requirement — area size, type of fence, timeline, any special needs..."
                      required
                    />

                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={sending}
                      className="rf-btn rf-btn--primary rf-btn--full"
                    >
                      {sending ? (
                        <>
                          <span className="rf-spinner" aria-hidden="true" />
                          <span>Opening WhatsApp...</span>
                        </>
                      ) : (
                        'Send Message via WhatsApp'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="rf-map-panel">
              <div className="rf-map">
                <iframe
                  title="Rathna Fence Location — Kuttalam, Tamil Nadu"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=79.5400%2C11.0900%2C79.5900%2C11.1300&layer=mapnik&marker=11.1071%2C79.5663"
                  loading="lazy"
                />
              </div>

              <div className="rf-info-panel">
                <h3 className="rf-info-panel__title">Why Get a Quote from Us?</h3>
                {[
                  'Free site visit & assessment',
                  'Competitive pricing, no hidden costs',
                  'Turnkey installation & warranty',
                  'Instant response on WhatsApp',
                  'Flexible payment options',
                ].map((point) => (
                  <p key={point} className="rf-info-panel__item">
                    <span className="rf-info-panel__check" aria-hidden="true">✓</span>
                    {point}
                  </p>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
