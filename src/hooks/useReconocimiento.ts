import { useCallback, useEffect, useRef, useState } from 'react';
import { FRASES } from '../data/frases';
import { stopSpeaking } from '../utils/audio';
import { reconocedor } from '../utils/voz/plataforma';
import { FalloEscucha, type ErrorEscucha } from '../utils/voz/reconocedor';

export interface Escucha {
  alternativas?: string[];
  error?: ErrorEscucha;
}

export const MENSAJES_ERROR: Record<Exclude<ErrorEscucha, 'cancelado'>, string> = {
  permiso: 'Para la persona adulta: falta permitir el micrófono en los ajustes.',
  red: 'Sin conexión, el micrófono no puede escuchar. Sigamos jugando sin él.',
  silencio: FRASES.noEscucho[0],
  idioma: 'Para la persona adulta: este equipo no tiene reconocimiento de voz en español.',
  no_disponible: 'El micrófono no está disponible en este equipo. Usa el botón amarillo.',
  otro: 'No pudimos usar el micrófono. Probemos otra vez.'
};

export function useReconocimiento() {
  const [escuchando, setEscuchando] = useState(false);
  const sesion = useRef(0);

  // Descarta la escucha en curso: su resultado ya no vale.
  const cancelar = useCallback(() => {
    sesion.current++;
    reconocedor.cancelar();
    setEscuchando(false);
  }, []);

  useEffect(() => {
    const alOcultar = () => {
      if (document.hidden) cancelar();
    };
    document.addEventListener('visibilitychange', alOcultar);
    return () => {
      document.removeEventListener('visibilitychange', alOcultar);
      cancelar();
    };
  }, [cancelar]);

  // Devuelve null si la sesión quedó obsoleta.
  const escuchar = useCallback(async (): Promise<Escucha | null> => {
    const mia = ++sesion.current;
    stopSpeaking(); // para que el micrófono no capte a la propia app
    setEscuchando(true);
    let respuesta: Escucha;
    try {
      let alternativas: string[];
      try {
        alternativas = await reconocedor.escuchar('es-CL');
      } catch (e) {
        if (!(e instanceof FalloEscucha && e.tipo === 'idioma') || mia !== sesion.current) throw e;
        alternativas = await reconocedor.escuchar('es-419');
      }
      respuesta = { alternativas };
    } catch (e) {
      respuesta = { error: e instanceof FalloEscucha ? e.tipo : 'otro' };
    }
    if (mia !== sesion.current || respuesta.error === 'cancelado') return null;
    setEscuchando(false);
    return respuesta;
  }, []);

  return { escuchando, escuchar, cancelar };
}
