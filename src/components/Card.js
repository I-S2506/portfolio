// src/components/Card.js
import React from 'react';

export default function Card({ icon, title, children, className = '', style }) {
  return (
    <article className={`card fade-up ${className}`} style={style}>
      {(icon || title) && (
        <div className="card__head">
          {icon && <span className="card__icon">{icon}</span>}
          {title && <h2 className="card__title">{title}</h2>}
        </div>
      )}
      <div className="card__body">{children}</div>
    </article>
  );
}
