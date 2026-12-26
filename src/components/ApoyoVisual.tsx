import React from 'react';

export const esImagen = (apoyo: string) => /^\/|^assets\/|^data:|^https?:/.test(apoyo);

// Emoji o dibujo propio. El tamaño sale del tamaño de letra de `className` en ambos casos.
export const ApoyoVisual: React.FC<{ apoyo: string; className?: string }> = ({ apoyo, className = '' }) =>
  esImagen(apoyo) ? (
    <span className={`inline-block ${className}`}>
      <img src={apoyo} alt="" className="inline-block object-contain align-middle" style={{ width: '1.15em', height: '1.15em' }} draggable={false} />
    </span>
  ) : (
    <span className={`inline-block ${className}`}>{apoyo}</span>
  );
