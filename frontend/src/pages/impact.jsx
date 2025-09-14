import React, { useState } from 'react';
import ImpactCard from '../components/ImpactCard.jsx';
import './impact.css';
import { Link } from 'react-router-dom';

/**
 * small helper to return a safe image url.
 * If src is falsy, returns a placeholder path that lives in /public/placeholders/
 */
function safeImg(src, fallback = '/placeholders/impact-placeholder.jpg') {
  if (!src) return fallback;
  // if src already looks like an absolute URL, return it
  if (typeof src === 'string' && (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/'))) {
    return src;
  }
  return fallback;
}

const IMPACTS = [
  {
    id: 'waste-bags',
    title: 'Waste to Bags — Community Weavers',
    subtitle: 'Transforming plastic waste into market-ready tote bags.',
    images: [
      '/placeholders/impact-bags-1.jpg',
      '/placeholders/impact-bags-2.jpg',
      '/placeholders/impact-bags-3.jpg'
    ],
    stats: { items: 4200, income: '₹3.5L', makers: 30 },
    details:
      `We trained 30 women artisans to collect, clean and weave plastic strips into durable tote bags. This program diverted over 1.2 tonnes of plastic in the first year while generating steady income.
      
Project highlights:
• Community training workshops (12 workshops)
• Quality control and design support for market-ready pieces
• School outreach and collection drives`
  },
  {
    id: 'reclaimed-wood',
    title: 'Reclaimed Wood Furniture Drive',
    subtitle: 'Upcycling recovered timber into beautiful furniture.',
    images: [
      '/placeholders/impact-wood-1.jpg',
      '/placeholders/impact-wood-2.jpg',
      '/placeholders/impact-wood-3.jpg'
    ],
    stats: { items: 520, income: '₹4.1L', makers: 12 },
    details:
      `Partnered with local carpenters to reclaim barn and construction timber, upcycle it into tables and shelves. Each reclaimed table prevents ~30kg CO₂ compared to new timber sourcing.

Project highlights:
• Technician training in low-energy finishing
• Local sales channels and shipping support
• Furniture repair guides for long-term use`
  },
  {
    id: 'toothbrush',
    title: 'Toothbrush Swap for Schools',
    subtitle: 'Replacing single-use plastic with biodegradable bamboo toothbrushes.',
    images: [
      '/placeholders/impact-tooth-1.jpg',
      '/placeholders/impact-tooth-2.jpg',
      '/placeholders/impact-tooth-3.jpg'
    ],
    stats: { items: 7200, income: '₹1.1L', makers: 8 },
    details:
      `Distributed biodegradable toothbrushes to schools together with hygiene education. We measured behavior change — 72% of students switched from plastic to bamboo brushes in pilot schools.

Project highlights:
• Distribution to 12 schools
• Teacher training modules included
• Student art contests to raise awareness`
  }
];

export default function Impact() {
  const initial = IMPACTS && IMPACTS.length ? IMPACTS[0] : null;
  const [active, setActive] = useState(initial);

  if (!active) {
    // defensive: if data is empty, show a friendly message
    return (
      <div className="impact-page container" style={{ paddingTop: 20 }}>
        <h1>Our Impact</h1>
        <p className="lead">No impact stories are available yet. Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="impact-page container" style={{ paddingTop: 20 }}>
      <header className="impact-hero" role="banner">
        <div className="impact-hero-left">
          <h1>Our Impact — People, Planet & Products</h1>
          <p className="lead">
            We partner with local makers to turn waste into income and meaningful products. Explore detailed stories, photo galleries and measurable outcomes from our projects.
          </p>

          <div className="impact-stats" role="list" aria-label="Key impact statistics">
            <div className="stat" role="listitem">
              <div className="big">8,500 <span className="unit">kg</span></div>
              <div className="label">Waste diverted</div>
            </div>
            <div className="stat" role="listitem">
              <div className="big">1,200+</div>
              <div className="label">Products sold</div>
            </div>
            <div className="stat" role="listitem">
              <div className="big">30+</div>
              <div className="label">Makers supported</div>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <Link className="btn" to="/shop">Shop products</Link>
            <a className="btn" style={{ marginLeft: 12, background: '#666' }} href="/contact">Get involved</a>
          </div>
        </div>

        <div className="impact-hero-right" aria-hidden="false">
          <img
            src={safeImg('/eco-hero.jpg')}
            alt="Artisans crafting upcycled products"
            onError={(e) => { e.target.onerror = null; e.target.src = '/placeholders/impact-placeholder.jpg'; }}
          />
        </div>
      </header>

      <section className="impact-intro">
        <h2>Projects & Stories</h2>
        <p>Click any story to read more and view a photo gallery from the field.</p>
      </section>

      <section className="impact-grid" aria-live="polite">
        <aside className="impact-list" aria-label="Impact projects list">
          {IMPACTS.map((p) => (
            <div
              key={p.id}
              className={`impact-list-item ${active.id === p.id ? 'active' : ''}`}
              onClick={() => setActive(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(p); } }}
              aria-pressed={active.id === p.id}
            >
              <div className="thumb">
                <img
                  src={safeImg(p.images && p.images[0])}
                  alt={p.title}
                  onError={(e) => { e.target.onerror = null; e.target.src = '/placeholders/impact-placeholder.jpg'; }}
                />
              </div>
              <div className="meta">
                <div className="title">{p.title}</div>
                <div className="summary">{p.subtitle}</div>
                <div className="mini-stats">
                  <span>{(p.stats && p.stats.items) || '—'} items</span> • <span>{(p.stats && p.stats.income) || '—'}</span>
                </div>
              </div>
            </div>
          ))}
        </aside>

        <div className="impact-detail">
          <div className="detail-gallery">
            <Gallery images={active.images} />
          </div>

          <div className="detail-body">
            <h3>{active.title}</h3>
            <div className="detail-stats">
              <div><strong>Items produced:</strong> {active.stats?.items ?? '—'}</div>
              <div><strong>Revenue (est):</strong> {active.stats?.income ?? '—'}</div>
              <div><strong>Makers:</strong> {active.stats?.makers ?? '—'}</div>
            </div>

            <p className="detail-text" style={{ whiteSpace: 'pre-line' }}>{active.details}</p>

            <div className="detail-actions">
              <Link className="btn" to="/shop">Shop items</Link>
              <a className="btn" style={{ marginLeft: 8, background: '#666' }} href="/contact">Partner with us</a>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-more">
        <h2>More stories</h2>
        <div className="cards-row">
          {IMPACTS.map(p => <ImpactCard key={p.id} project={p} />)}
        </div>
      </section>
    </div>
  );
}

/* small inline gallery component (keeps state local) */
function Gallery({ images = [] }) {
  const [i, setI] = useState(0);

  // ensure valid images list (fallback if missing)
  const safeImages = images.length
    ? images.map((s) => safeImg(s))
    : ['/placeholders/impact-placeholder.jpg'];

  // reset index if current is out of range (prevents flicker)
  React.useEffect(() => {
    if (i >= safeImages.length) setI(0);
  }, [safeImages.length, i]);

  const current = safeImages[i];

  return (
    <div className="gallery" role="region" aria-label="Project gallery">
      <div className="gallery-main card">
        <img
          src={current}
          alt={`Gallery image ${i + 1}`}
          onError={(e) => { e.target.onerror = null; e.target.src = '/placeholders/impact-placeholder.jpg'; }}
        />
      </div>

      {safeImages.length > 1 && (
        <div className="gallery-thumbs" role="tablist" aria-label="Gallery thumbnails">
          {safeImages.map((src, idx) => (
            <button
              key={idx}
              className={`thumb-btn ${idx === i ? 'active' : ''}`}
              onClick={() => setI(idx)}
              aria-pressed={idx === i}
              aria-label={`Show image ${idx + 1}`}
            >
              <img
                src={src}
                alt={`Thumbnail ${idx + 1}`}
                onError={(e) => { e.target.onerror = null; e.target.src = '/placeholders/impact-placeholder.jpg'; }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

