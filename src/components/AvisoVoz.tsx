import React, { useEffect, useState } from 'react';
import { comprobarVoz, instalarVoz } from '../utils/audio';

// Aviso para el adulto cuando el equipo no puede hablar: nunca fallar en silencio.
export const AvisoVoz: React.FC = () => {
  const [sinVoz, setSinVoz] = useState(false);

  useEffect(() => {
    let vigente = true;
    const revisar = () => {
      comprobarVoz().then(hay => {
        if (vigente) setSinVoz(!hay);
      });
    };
    revisar();
    // Al volver de instalar la voz se revisa de nuevo
    document.addEventListener('visibilitychange', revisar);
    return () => {
      vigente = false;
      document.removeEventListener('visibilitychange', revisar);
    };
  }, []);

  if (!sinVoz) return null;
  const instalar = instalarVoz();

  return (
    <div role="alert" className="max-w-2xl mx-auto my-2 px-4 py-3 rounded-2xl bg-white border-4 border-[#FF6B6B] text-[#1A535C] text-sm font-bold text-center">
      <p>Para la persona adulta: este equipo no tiene una voz en español activa, así que la app no puede hablar. Activa o instala la voz en los ajustes de «Texto a voz».</p>
      {instalar && (
        <button onClick={() => instalar()} className="mt-2 min-h-12 px-5 rounded-2xl bg-[#1A535C] text-white font-black">
          Instalar voz
        </button>
      )}
    </div>
  );
};
