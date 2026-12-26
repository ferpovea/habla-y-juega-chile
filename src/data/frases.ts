// Frases habladas por situación. Máximo un modismo por frase y sin suponer el género.
export const FRASES = {
  saludo: ['¡Hola! Soy Rocío, la ranita. ¿Juguemos a hablar?'],
  // Solo cuando el micrófono escuchó la palabra
  acierto: ['¡Te pasaste!', '¡Qué bacán!', '¡Buena! Se escuchó clarito.', '¡Eso! Te salió súper bien.'],
  // Logros que no dependen de haber escuchado al niño
  celebracion: ['¡Te pasaste!', '¡Qué bacán!', '¡Eso! Te salió súper bien.'],
  casi: ['¡Casi, casi! Escucha de nuevo y probemos juntos.'],
  noEscucho: ['No te escuché. Acércate un poquito y probemos otra vez.'],
  practicar: ['¡Qué bueno que practicaste! Ganaste una estrella.'],
  repasar: ['¡Qué bueno que practicaste!'],
  cambio: ['¡Vamos con otra!']
} as const;

export type Situacion = keyof typeof FRASES;

const anterior: Partial<Record<Situacion, string>> = {};

// Elige una frase evitando repetir la anterior de la misma situación.
export function frase(situacion: Situacion, azar: () => number = Math.random): string {
  const todas: readonly string[] = FRASES[situacion];
  const posibles = todas.length > 1 ? todas.filter(f => f !== anterior[situacion]) : todas;
  const elegida = posibles[Math.floor(azar() * posibles.length)];
  anterior[situacion] = elegida;
  return elegida;
}
