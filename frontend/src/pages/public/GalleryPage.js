import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import { usePageSEO } from '../../utils/seo';
import '../../styles/public.css';

const CATEGORIES = ['All', 'Chain-Link', 'Ornamental', 'Wooden', 'Electric', 'Mesh', 'Gates'];

const GALLERY_ITEMS = [
  {
    id: 1,
    src: '/fence_hero.png',
    title: 'Green Ornamental Perimeter',
    category: 'Ornamental',
    location: 'Coimbatore',
    year: '2024',
  },
  {
    id: 2,
    src: '/gallery_chainlink.png',
    title: 'Commercial Chain-Link',
    category: 'Chain-Link',
    location: 'Chennai',
    year: '2024',
  },
  {
    id: 3,
    src: '/gallery_wood.png',
    title: 'Residential Cedar Privacy Fence',
    category: 'Wooden',
    location: 'Bangalore',
    year: '2023',
  },
  {
    id: 4,
    src: '/gallery_ornamental.png',
    title: 'Luxury Iron Estate Gate',
    category: 'Ornamental',
    location: 'Hyderabad',
    year: '2023',
  },
  {
    id: 5,
    src: '/gallery_electric.png',
    title: 'Industrial High-Security Electric',
    category: 'Electric',
    location: 'Pune',
    year: '2024',
  },
  {
    id: 6,
    src: '/gallery_mesh.png',
    title: 'Sports Court Mesh Perimeter',
    category: 'Mesh',
    location: 'Madurai',
    year: '2023',
  },
  {
    id: 7,
    src: '/gallery_chainlink.png',
    title: 'Farm Boundary Chain-Link',
    category: 'Chain-Link',
    location: 'Tiruppur',
    year: '2022',
  },
  {
    id: 8,
    src: '/gallery_wood.png',
    title: 'Garden Wooden Picket Fence',
    category: 'Wooden',
    location: 'Mysore',
    year: '2022',
  },
  {
    id: 9,
    src: '/gallery_ornamental.png',
    title: 'Decorative Wrought Iron Railings',
    category: 'Gates',
    location: 'Salem',
    year: '2024',
  },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function GalleryCard({ item, onClick, index }) {
  const [ref, visible] = useScrollReveal();

  return (
    <article
      ref={ref}
      onClick={() => onClick(item)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(item); } }}
      role="button"
      tabIndex={0}
      aria-label={`View ${item.title}`}
      className={`rf-gallery-card rf-reveal${visible ? ' rf-reveal--visible' : ''}`}
      style={{ transitionDelay: `${index * 0.06}s` }}
    >
      <div className="rf-gallery-card__img-wrap">
        <img
          src={item.src}
          alt={`${item.title} — ${item.category} fencing project in ${item.location}`}
          className="rf-gallery-card__img"
          loading="lazy"
          width="400"
          height="220"
        />
        <div className="rf-gallery-card__overlay" aria-hidden="true">
          <span className="rf-gallery-card__overlay-text">View Full Image</span>
        </div>
        <span className="rf-gallery-card__badge">{item.category}</span>
      </div>

      <div className="rf-gallery-card__body">
        <h2 className="rf-gallery-card__title">{item.title}</h2>
        <div className="rf-gallery-card__meta">
          <span>{item.location}</span>
          <span>{item.year}</span>
        </div>
      </div>
    </article>
  );
}

function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="rf-lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.title}`}
    >
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="rf-lightbox__nav rf-lightbox__nav--prev"
        aria-label="Previous image"
      >
        ‹
      </button>

      <div className="rf-lightbox__content" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.src}
          alt={`${item.title} — ${item.category} fencing in ${item.location}, ${item.year}`}
          className="rf-lightbox__img"
        />
        <div className="rf-lightbox__footer">
          <div>
            <h3 className="rf-lightbox__title">{item.title}</h3>
            <div className="rf-lightbox__meta">
              <span>{item.location}</span>
              <span>{item.year}</span>
              <span className="rf-lightbox__category">{item.category}</span>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rf-lightbox__close">Close</button>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="rf-lightbox__nav rf-lightbox__nav--next"
        aria-label="Next image"
      >
        ›
      </button>
    </div>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  usePageSEO({
    title: 'Project Gallery — Fencing Portfolio',
    description: 'Browse Rathna Fence completed projects — chain-link, ornamental iron, wooden, electric and mesh fencing across South India. 500+ installations since 2009.',
    path: '/gallery',
    image: '/gallery_ornamental.png',
  });

  const filtered = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const openLightbox = (item) => setLightboxItem(item);
  const closeLightbox = () => setLightboxItem(null);

  const currentIndex = lightboxItem ? filtered.findIndex((g) => g.id === lightboxItem.id) : -1;
  const goPrev = () => {
    if (currentIndex > 0) setLightboxItem(filtered[currentIndex - 1]);
  };
  const goNext = () => {
    if (currentIndex < filtered.length - 1) setLightboxItem(filtered[currentIndex + 1]);
  };

  return (
    <div className="public-site">
      <Navbar />

      <main id="main-content">
        <header className="rf-page-hero">
          <div className="rf-page-hero__orb rf-page-hero__orb--1" aria-hidden="true" />
          <div className="rf-page-hero__orb rf-page-hero__orb--2" aria-hidden="true" />
          <p className="rf-page-hero__eyebrow">Our Portfolio</p>
          <h1 className="rf-page-hero__title">Project Gallery</h1>
          <p className="rf-page-hero__desc">
            Explore our completed projects across residential, commercial, and industrial sectors.
          </p>
        </header>

        <nav className="rf-gallery-filters" aria-label="Gallery category filters">
          <div className="rf-gallery-filters__inner">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`filter-${cat.toLowerCase().replace(/\s/g, '-')}`}
                onClick={() => setActiveCategory(cat)}
                className={`rf-filter-btn${activeCategory === cat ? ' rf-filter-btn--active' : ''}`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </nav>

        <section className="rf-gallery-section" aria-label="Project gallery">
          <p className="rf-gallery-count">
            Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>

          <div className="rf-grid rf-grid--gallery">
            {filtered.map((item, i) => (
              <GalleryCard key={item.id} item={item} onClick={openLightbox} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rf-gallery-empty">
              <p style={{ fontSize: 16, fontWeight: 600 }}>No projects found in this category.</p>
            </div>
          )}
        </section>
      </main>

      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={closeLightbox} onPrev={goPrev} onNext={goNext} />
      )}

      <Footer />
    </div>
  );
}
