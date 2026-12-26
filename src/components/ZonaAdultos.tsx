import React, { useState } from 'react';
import { BarreraAdulto } from './BarreraAdulto';
import { useProgresoContext } from '../hooks/useProgreso';

export const ZonaAdultos: React.FC = () => {
  const { borrar } = useProgresoContext();
  const [abierta, setAbierta] = useState(false);
  const [autorizada, setAutorizada] = useState(false);
  const [borrado, setBorrado] = useState(false);

  const cerrar = () => {
    setAbierta(false);
    setAutorizada(false);
    setBorrado(false);
  };

  return (
    <>
      <button type="button" onClick={() => setAbierta(true)} className="min-h-12 px-3 text-xs font-bold text-amber-800 underline">
        Zona de adultos
      </button>
      {abierta && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="titulo-adultos" className="bg-white text-[#1A535C] rounded-3xl p-5 w-full max-w-md max-h-[90vh] overflow-y-auto text-left space-y-3">
            <h2 id="titulo-adultos" className="text-xl font-black">Zona de adultos</h2>
            {!autorizada ? (
              <BarreraAdulto accion="Entrar" onCorrecta={() => setAutorizada(true)} />
            ) : borrado ? (
              <p role="status" className="text-sm font-bold">El progreso se borró.</p>
            ) : (
              <>
                <p className="text-sm font-medium">Borrar el progreso elimina las estrellas y los logros de este dispositivo. No se puede deshacer.</p>
                <button
                  type="button"
                  onClick={() => {
                    borrar();
                    setBorrado(true);
                  }}
                  className="w-full min-h-12 rounded-2xl bg-red-700 text-white font-black"
                >
                  Borrar progreso
                </button>
              </>
            )}
            <details className="text-sm font-medium">
              <summary className="min-h-12 flex items-center font-black cursor-pointer">Privacidad</summary>
              <ul className="list-disc pl-5 space-y-1">
                <li>No hay cuentas, anuncios, analítica ni compras.</li>
                <li>Las estrellas, los logros y la decisión sobre el micrófono quedan solo en este dispositivo.</li>
                <li>La app no guarda ni envía grabaciones de voz.</li>
                <li>Si una persona adulta activa el micrófono, el servicio de reconocimiento de voz del dispositivo o del navegador escucha la palabra. Ese servicio puede procesar la voz fuera del teléfono según sus propias condiciones.</li>
              </ul>
            </details>
            <button type="button" onClick={cerrar} className="w-full min-h-12 rounded-2xl bg-[#FFE66D] font-black">
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
};
