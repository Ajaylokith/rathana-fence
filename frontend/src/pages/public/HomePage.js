import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import { usePageSEO, ORGANIZATION_JSONLD } from '../../utils/seo';
import '../../styles/public.css';

const FEATURES = [
  {
    icon: '🛡️',
    title: 'Premium Security',
    desc: 'Industry-grade materials engineered for maximum protection and longevity in all weather conditions.',
  },
  {
    icon: '🔧',
    title: 'Expert Installation',
    desc: 'Our certified team delivers flawless installations on time, with minimal disruption to your property.',
  },
  {
    icon: '✨',
    title: 'Custom Designs',
    desc: 'Tailored fencing solutions that match your aesthetic vision — from ornamental iron to modern mesh.',
  },
  {
    icon: '🤝',
    title: 'Lifetime Support',
    desc: 'Comprehensive after-sales service and maintenance plans to keep your fence in perfect condition.',
  },
];

const SERVICES = [
  { name: 'Chain-Link Fencing', icon: '⛓', desc: 'Durable & cost-effective perimeter security for homes and businesses.' },
  { name: 'Ornamental Iron', icon: '✦', desc: 'Elegant decorative fences that add curb appeal and lasting value.' },
  { name: 'Wooden Fencing', icon: 'W', desc: 'Natural beauty and privacy with premium treated timber.' },
  { name: 'Electric Fencing', icon: '⚡', desc: 'High-security electrified perimeters for industrial and farm use.' },
  { name: 'Welded Mesh', icon: '▦', desc: 'Rigid panel systems ideal for sports courts and commercial sites.' },
  { name: 'Automated Gates', icon: 'G', desc: 'Smart motorised entry systems with remote and app control.' },
];

const STATS = [
  { value: '500+', label: 'Projects Completed' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Expert Installers' },
];

function useScrollReveal(threshold = 0.18) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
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

export default function HomePage() {
  usePageSEO({
    title: 'Premium Fencing Solutions in South India',
    description: 'Rathna Fence — trusted fencing experts since 2009. Chain-link, ornamental iron, wooden, electric fencing and automated gates. 500+ projects across Tamil Nadu. Free quotes.',
    path: '/home',
    jsonLd: ORGANIZATION_JSONLD,
    jsonLdId: 'home-jsonld',
  });

  return (
    <div className="public-site">
      <Navbar />

      <main id="main-content">
        <section id="home" className="rf-hero" aria-label="Hero">
          <div
            className="rf-hero__bg"
            style={{ backgroundImage: 'url(/fence_hero.png)' }}
            role="img"
            aria-label="Premium fence installation by Rathna Fence"
          />
          <div className="rf-hero__overlay" aria-hidden="true" />

          <div className="rf-hero__content">
            <div className="rf-hero__badge">Trusted Since 2009</div>

            <h1 className="rf-hero__title">
              Securing Boundaries,<br />
              <span className="rf-hero__title-accent">Building Trust</span>
            </h1>

            <p className="rf-hero__subtitle">
              Rathna Fence delivers premium fencing solutions — from ornamental iron gates
              to heavy-duty industrial perimeters. Quality craftsmanship, every time.
            </p>

            <div className="rf-hero__actions">
              <Link to="/contact" className="rf-btn rf-btn--primary">Get a Free Quote</Link>
              <Link to="/gallery" className="rf-btn rf-btn--ghost">View Gallery</Link>
            </div>
          </div>

          <div className="rf-hero__scroll" aria-hidden="true">
            <span>SCROLL</span>
            <div className="rf-hero__scroll-line" />
          </div>
        </section>

        <section className="rf-stats" aria-label="Company statistics">
          <div className="rf-stats__grid">
            {STATS.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.1}>
                <div>
                  <div className="rf-stats__value">{s.value}</div>
                  <div className="rf-stats__label">{s.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="about" className="rf-section rf-section--white">
          <div className="rf-section__inner">
            <FadeIn>
              <p className="rf-section__eyebrow">Why Choose Us</p>
              <h2 className="rf-section__title">The Rathna Fence Advantage</h2>
              <p className="rf-section__desc">
                Decades of expertise combined with modern techniques to deliver fencing that lasts a lifetime.
              </p>
            </FadeIn>

            <div className="rf-grid rf-grid--features">
              {FEATURES.map((f, i) => (
                <FadeIn key={f.title} delay={i * 0.1}>
                  <article className="rf-card rf-card--feature">
                    <div className="rf-card__icon" aria-hidden="true">{f.icon}</div>
                    <h3 className="rf-card__title">{f.title}</h3>
                    <p className="rf-card__text">{f.desc}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="rf-section rf-section--alt">
          <div className="rf-section__inner">
            <FadeIn>
              <p className="rf-section__eyebrow">What We Offer</p>
              <h2 className="rf-section__title">Our Services</h2>
              <p className="rf-section__desc">
                From residential driveways to industrial perimeters — we've got you covered.
              </p>
            </FadeIn>

            <div className="rf-grid rf-grid--services">
              {SERVICES.map((s, i) => (
                <FadeIn key={s.name} delay={i * 0.08}>
                  <article className="rf-card rf-card--service">
                    <span className="rf-card__icon rf-card__icon--service" aria-hidden="true">{s.icon}</span>
                    <div>
                      <h3 className="rf-card__title rf-card__title--sm">{s.name}</h3>
                      <p className="rf-card__text rf-card__text--sm">{s.desc}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="rf-cta" aria-label="Call to action">
          <FadeIn>
            <h2 className="rf-cta__title">Ready to Secure Your Property?</h2>
            <p className="rf-cta__desc">
              Contact our team today for a free site assessment and personalised quote.
            </p>
            <Link to="/contact" className="rf-btn rf-btn--primary rf-btn--lg">Contact Us Now</Link>
          </FadeIn>
        </section>
      </main>

      <Footer />
    </div>
  );
}
