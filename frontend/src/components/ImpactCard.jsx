import React from 'react';
import './ImpactCard.css';

/**
 * Simple presentational ImpactCard used on /impact page.
 * Keeps markup minimal so import can't fail.
 */
export default function ImpactCard({ project }) {
  if (!project) return null;

  const img = (project.images && project.images[0]) ? project.images[0] : '/placeholders/impact-placeholder.jpg';

  return (
    <article className="impact-card" aria-labelledby={`impact-${project.id}-title`}>
      <div className="ic-thumb">
        <img src={img} alt={project.title || 'Impact image'} onError={(e)=>{ e.target.onerror = null; e.target.src='/placeholders/impact-placeholder.jpg'; }} />
      </div>
      <div className="ic-body">
        <h4 id={`impact-${project.id}-title`}>{project.title}</h4>
        <p className="ic-summary">{project.subtitle}</p>
        <div className="ic-stats">
          <span>{project.stats?.items ?? '—'} items</span>
          <span>{project.stats?.income ?? '—'}</span>
        </div>
      </div>
    </article>
  );
}
