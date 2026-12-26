import React from 'react';
import { BarreraAdulto } from './BarreraAdulto';

interface PermisoAdultoProps {
  onPermitir: () => void;
  onSinMicrofono: () => void;
}

export const PermisoAdulto: React.FC<PermisoAdultoProps> = ({ onPermitir, onSinMicrofono }) => {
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

        <BarreraAdulto accion="Permitir" onCorrecta={onPermitir} />
        <button type="button" onClick={onSinMicrofono} className="w-full min-h-12 rounded-2xl bg-[#FFE66D] text-[#1A535C] font-black">
          Jugar sin micrófono
        </button>
      </div>
    </div>
  );
};
