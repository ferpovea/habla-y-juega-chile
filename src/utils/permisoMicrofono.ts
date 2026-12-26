// Decisión de la persona adulta sobre el micrófono. Solo se guarda la decisión:
// nunca audio ni transcripciones.
export type DecisionMicrofono = 'permitido' | 'sin_microfono' | null;

const CLAVE = 'habla_chile_microfono';

export function leerDecision(): DecisionMicrofono {
  try {
    const valor = localStorage.getItem(CLAVE);
    return valor === 'permitido' || valor === 'sin_microfono' ? valor : null;
  } catch {
    return null;
  }
}

export function guardarDecision(valor: Exclude<DecisionMicrofono, null>) {
  try {
    localStorage.setItem(CLAVE, valor);
  } catch {
    // Sin almacenamiento se volverá a preguntar
  }
}

// Barrera simple para adultos: una multiplicación.
export function nuevaPreguntaAdulto(azar: () => number = Math.random) {
  const a = 6 + Math.floor(azar() * 4);
  const b = 6 + Math.floor(azar() * 4);
  return { texto: `${a} × ${b}`, respuesta: a * b };
}
