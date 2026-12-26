// Progreso guardado en el dispositivo. Una estrella por logro nuevo y una por práctica
// al día en cada ejercicio.

export type TipoLogro = 'palabras' | 'vocales' | 'letras' | 'praxias' | 'r' | 'repite' | 'quiz';

export interface Progreso {
  // id logrados por tipo
  logros: Partial<Record<TipoLogro, string[]>>;
  // "tipo:id" → último día en que dio estrella
  practicas: Record<string, string>;
}

export const CLAVE_PROGRESO = 'habla_chile_progreso';
export const CLAVE_ESTRELLAS = 'habla_chile_estrellas';

export const progresoVacio = (): Progreso => ({ logros: {}, practicas: {} });

const esObjeto = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

// Tolera datos dañados: conserva lo que se pueda leer.
export function leerProgreso(texto: string | null): Progreso {
  const progreso = progresoVacio();
  try {
    const datos: unknown = JSON.parse(texto ?? '');
    if (!esObjeto(datos)) return progreso;
    if (esObjeto(datos.logros)) {
      for (const [tipo, ids] of Object.entries(datos.logros)) {
        if (Array.isArray(ids)) progreso.logros[tipo as TipoLogro] = ids.filter((id): id is string => typeof id === 'string');
      }
    }
    if (esObjeto(datos.practicas)) {
      for (const [clave, dia] of Object.entries(datos.practicas)) {
        if (typeof dia === 'string') progreso.practicas[clave] = dia;
      }
    }
  } catch {
    // Sin datos o ilegibles: se empieza de cero
  }
  return progreso;
}

export function leerEstrellas(texto: string | null): number {
  const n = Number.parseInt(texto ?? '', 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function diaLocal(fecha = new Date()): string {
  return `${fecha.getFullYear()}-${fecha.getMonth() + 1}-${fecha.getDate()}`;
}

export function registrarLogro(progreso: Progreso, tipo: TipoLogro, id: string, dia: string) {
  const clave = `${tipo}:${id}`;
  if (progreso.practicas[clave] === dia) return { progreso, estrella: false };
  const ids = progreso.logros[tipo] ?? [];
  return {
    progreso: {
      logros: { ...progreso.logros, [tipo]: ids.includes(id) ? ids : [...ids, id] },
      practicas: { ...progreso.practicas, [clave]: dia }
    },
    estrella: true
  };
}
