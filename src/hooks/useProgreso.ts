import { createContext, useCallback, useContext, useRef, useState } from 'react';
import {
  CLAVE_ESTRELLAS,
  CLAVE_PROGRESO,
  diaLocal,
  leerEstrellas,
  leerProgreso,
  progresoVacio,
  registrarLogro,
  type Progreso,
  type TipoLogro
} from '../utils/progreso';

const leer = (clave: string) => {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
};

const guardar = (clave: string, valor: string) => {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento el progreso dura solo esta sesión
  }
};

export function useProgreso() {
  const [estado, setEstado] = useState(() => ({
    estrellas: leerEstrellas(leer(CLAVE_ESTRELLAS)),
    progreso: leerProgreso(leer(CLAVE_PROGRESO))
  }));
  // Copia al día para responder en el acto si hubo estrella
  const actual = useRef(estado);

  const aplicar = useCallback((estrellas: number, progreso: Progreso) => {
    actual.current = { estrellas, progreso };
    guardar(CLAVE_ESTRELLAS, String(estrellas));
    guardar(CLAVE_PROGRESO, JSON.stringify(progreso));
    setEstado(actual.current);
  }, []);

  // Devuelve true si se ganó una estrella.
  const registrar = useCallback(
    (tipo: TipoLogro, id: string) => {
      const { progreso, estrella } = registrarLogro(actual.current.progreso, tipo, id, diaLocal());
      if (estrella) aplicar(actual.current.estrellas + 1, progreso);
      return estrella;
    },
    [aplicar]
  );

  const borrar = useCallback(() => aplicar(0, progresoVacio()), [aplicar]);

  const logrados = (tipo: TipoLogro) => new Set(estado.progreso.logros[tipo] ?? []);

  return { estrellas: estado.estrellas, registrar, logrados, borrar };
}

export type ContextoProgreso = ReturnType<typeof useProgreso>;

export const ProgresoContext = createContext<ContextoProgreso | null>(null);

export function useProgresoContext(): ContextoProgreso {
  const contexto = useContext(ProgresoContext);
  if (!contexto) throw new Error('Falta ProgresoContext');
  return contexto;
}
