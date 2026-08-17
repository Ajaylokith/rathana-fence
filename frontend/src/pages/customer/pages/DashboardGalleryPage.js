import React, { useState } from 'react';
import { FiFilter, FiImage, FiX } from 'react-icons/fi';
import { PageHeader, PageShell, Section } from '../../../components/common/PageShell';

const CATEGORIES = ['All', 'Chain-Link', 'Ornamental', 'Wooden', 'Electric', 'Mesh', 'Gates'];

const GALLERY_ITEMS = [
  { id: 1, src: '/fence_hero.png',       title: 'Green Ornamental Perimeter',      category: 'Ornamental', location: 'Coimbatore', year: '2024' },
  { id: 2, src: '/gallery_chainlink.png', title: 'Commercial Chain-Link',           category: 'Chain-Link', location: 'Chennai',    year: '2024' },
  { id: 3, src: '/gallery_wood.png',      title: 'Residential Cedar Privacy Fence', category: 'Wooden',     location: 'Bangalore',  year: '2023' },
  { id: 4, src: '/gallery_ornamental.png',title: 'Luxury Iron Estate Gate',         category: 'Ornamental', location: 'Hyderabad',  year: '2023' },
  { id: 5, src: '/gallery_electric.png',  title: 'Industrial High-Security Electric',category: 'Electric',  location: 'Pune',       year: '2024' },
  { id: 6, src: '/gallery_mesh.png',      title: 'Sports Court Mesh Perimeter',     category: 'Mesh',       location: 'Madurai',    year: '2023' },
  { id: 7, src: '/gallery_chainlink.png', title: 'Farm Boundary Chain-Link',        category: 'Chain-Link', location: 'Tiruppur',   year: '2022' },
  { id: 8, src: '/gallery_wood.png',      title: 'Garden Wooden Picket Fence',      category: 'Wooden',     location: 'Mysore',     year: '2022' },
  { id: 9, src: '/gallery_ornamental.png',title: 'Decorative Wrought Iron Railings', category: 'Gates',     location: 'Salem',      year: '2024' },
];

function GalleryCard({ item, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden transition hover:shadow-md hover:-translate-y-0.5"
      style={{ transform: hovered ? 'translateY(-3px)' : 'translateY(0)', transition: 'all 0.25s ease' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 180 }}>
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-full object-cover"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.4s ease' }}
          loading="lazy"
        />
        {/* Category badge */}
        <span className="absolute top-2 left-2 rounded-full bg-emerald-700/90 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
          {item.category}
        </span>
        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-end p-3"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          <span className="text-xs font-semibold text-white">🔍 View full image</span>
        </div>
      </div>

      {/* Info */}
      <div className="px-4 py-3">
        <p className="text-sm font-semibold text-slate-900 truncate">{item.title}</p>
        <div className="mt-1 flex gap-3 text-xs text-slate-500">
          <span>📍 {item.location}</span>
          <span>🗓 {item.year}</span>
        </div>
      </div>
    </div>
  );
}

function Lightbox({ item, onClose, onPrev, onNext }) {
  React.useEffect(() => {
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
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
      style={{ animation: 'fadeIn 0.2s ease' }}
    >
      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 border border-white/20 text-white w-10 h-10 flex items-center justify-center text-xl hover:bg-white/20 transition"
      >‹</button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-xl overflow-hidden shadow-2xl bg-white animate-scale-in"
      >
        <img src={item.src} alt={item.title} className="w-full max-h-[60vh] object-cover block" />
        <div className="px-5 py-4 flex items-center justify-between flex-wrap gap-3 border-t border-slate-200">
          <div>
            <p className="font-semibold text-slate-900">{item.title}</p>
            <div className="flex gap-4 mt-1 text-sm text-slate-500">
              <span>📍 {item.location}</span>
              <span>🗓 {item.year}</span>
              <span className="inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">{item.category}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition"
          >
            <FiX className="h-4 w-4" /> Close
          </button>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 border border-white/20 text-white w-10 h-10 flex items-center justify-center text-xl hover:bg-white/20 transition"
      >›</button>
    </div>
  );
}

export default function DashboardGalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filtered = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const currentIndex = lightboxItem ? filtered.findIndex((g) => g.id === lightboxItem.id) : -1;
  const goPrev = () => { if (currentIndex > 0) setLightboxItem(filtered[currentIndex - 1]); };
  const goNext = () => { if (currentIndex < filtered.length - 1) setLightboxItem(filtered[currentIndex + 1]); };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Our Portfolio"
        title="Project Gallery"
        description="Browse our completed fencing projects across residential, commercial, and industrial sectors."
      />

      {/* ── Filter tabs ── */}
      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            id={`gallery-filter-${cat.toLowerCase()}`}
            onClick={() => setActiveCategory(cat)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activeCategory === cat
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {activeCategory === cat && <FiFilter className="h-3.5 w-3.5" />}
            {cat}
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      <Section
        title={`Showing ${filtered.length} project${filtered.length !== 1 ? 's' : ''}${activeCategory !== 'All' ? ` · ${activeCategory}` : ''}`}
      >
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <FiImage className="h-10 w-10 mb-3" />
            <p className="text-sm font-medium">No projects in this category.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <GalleryCard key={item.id} item={item} onClick={setLightboxItem} />
            ))}
          </div>
        )}
      </Section>

      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} onPrev={goPrev} onNext={goNext} />
      )}

      <style>{`@keyframes fadeIn { from{opacity:0}to{opacity:1} }`}</style>
    </PageShell>
  );
}
