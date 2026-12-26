import React, { useState } from 'react';
import { nuevaPreguntaAdulto } from '../utils/permisoMicrofono';

interface PermisoAdultoProps {
  onPermitir: () => void;
  onSinMicrofono: () => void;
}

export const PermisoAdulto: React.FC<PermisoAdultoProps> = ({ onPermitir, onSinMicrofono }) => {
  const [pregunta, setPregunta] = useState(() => nuevaPreguntaAdulto());
  const [respuesta, setRespuesta] = useState('');
  const [error, setError] = useState(false);

  const permitir = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(respuesta) === pregunta.respuesta) {
      onPermitir();
      return;
    }
    setError(true);
    setRespuesta('');
    setPregunta(nuevaPreguntaAdulto());
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
      <div role="dialog" aria-modal="true" aria-labelledby="titulo-permiso" className="bg-white text-[#1A535C] rounded-3xl p-5 w-full max-w-md text-left space-y-3 max-h-full overflow-y-auto">
        <h2 id="titulo-permiso" className="text-xl font-black">Para la persona adulta</h2>
        <p className="text-sm font-medium">
          Si permite el micrófono, la app escuchará solo cuando se toque el botón, para comparar la palabra dicha con la
          palabra de la pantalla.
        </p>
        <p className="text-sm font-medium">
          El servicio de reconocimiento de voz del dispositivo o del navegador puede procesar la voz fuera del teléfono
          (por ejemplo, en servidores de Google). Esta app no guarda ni envía grabaciones ni transcripciones.
        </p>
        <p className="text-sm font-medium">No es una evaluación del habla ni reemplaza a un fonoaudiólogo.</p>

        <form onSubmit={permitir} className="space-y-2">
          <label className="block text-sm font-black" htmlFor="respuesta-adulto">
            Para permitirlo, responda: ¿cuánto es {pregunta.texto}?
          </label>
          <input
            id="respuesta-adulto"
            inputMode="numeric"
            autoComplete="off"
            value={respuesta}
            onChange={e => setRespuesta(e.target.value)}
            className="w-full min-h-12 px-3 rounded-2xl border-2 border-[#1A535C] text-lg font-black select-text"
          />
          {error && <p role="alert" className="text-sm font-bold text-red-700">La respuesta no es correcta. Pruebe con esta otra.</p>}
          <button type="submit" className="w-full min-h-12 rounded-2xl bg-[#1A535C] text-white font-black">
            Permitir
          </button>
        </form>
        <button type="button" onClick={onSinMicrofono} className="w-full min-h-12 rounded-2xl bg-[#FFE66D] text-[#1A535C] font-black">
          Jugar sin micrófono
        </button>
      </div>
    </div>
  );
};
