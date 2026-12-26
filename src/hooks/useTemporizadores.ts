import { useCallback, useEffect, useRef } from 'react';

// Temporizadores ligados a la sección: al salir de ella se cancelan y no se crean nuevos.
export function useTemporizadores() {
  const montado = useRef(true);
  const pendientes = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    montado.current = true;
    const lista = pendientes.current;
    return () => {
      montado.current = false;
      lista.forEach(clearTimeout);
      lista.clear();
    };
  }, []);

  return useCallback((accion: () => void, ms: number) => {
    if (!montado.current) return;
    const id = setTimeout(() => {
      pendientes.current.delete(id);
      accion();
    }, ms);
    pendientes.current.add(id);
  }, []);
}
