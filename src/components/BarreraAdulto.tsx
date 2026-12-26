import React, { useState } from 'react';
import { nuevaPreguntaAdulto } from '../utils/permisoMicrofono';

// Barrera simple para adultos: responder una multiplicación.
export const BarreraAdulto: React.FC<{ accion: string; onCorrecta: () => void }> = ({ accion, onCorrecta }) => {
  const [pregunta, setPregunta] = useState(() => nuevaPreguntaAdulto());
  const [respuesta, setRespuesta] = useState('');
  const [error, setError] = useState(false);

  const comprobar = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(respuesta) === pregunta.respuesta) {
      onCorrecta();
      return;
    }
    setError(true);
    setRespuesta('');
    setPregunta(nuevaPreguntaAdulto());
  };

  return (
    <form onSubmit={comprobar} className="space-y-2">
      <label className="block text-sm font-black" htmlFor="respuesta-adulto">
        Para continuar, responda: ¿cuánto es {pregunta.texto}?
      </label>
      <input
        id="respuesta-adulto"
        autoFocus
        inputMode="numeric"
        autoComplete="off"
        value={respuesta}
        onChange={e => setRespuesta(e.target.value)}
        className="w-full min-h-12 px-3 rounded-2xl border-2 border-[#1A535C] text-lg font-black select-text"
      />
      {error && <p role="alert" className="text-sm font-bold text-red-700">La respuesta no es correcta. Pruebe con esta otra.</p>}
      <button type="submit" className="w-full min-h-12 rounded-2xl bg-[#1A535C] text-white font-black">
        {accion}
      </button>
    </form>
  );
};
