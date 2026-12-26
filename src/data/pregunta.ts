import type { Palabra } from '../types';

export interface Pregunta {
  correcta: Palabra;
  opciones: Palabra[];
}

// Tres opciones con dibujos distintos, para que solo una respuesta se vea correcta.
export function generarPregunta(palabras: Palabra[], azar: () => number = Math.random): Pregunta {
  const elegir = () => palabras[Math.floor(azar() * palabras.length)];
  const correcta = elegir();
  const opciones = [correcta];
  while (opciones.length < 3) {
    const otra = elegir();
    if (!opciones.some(o => o.id === otra.id || o.apoyoVisual === otra.apoyoVisual)) opciones.push(otra);
  }
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
  }
  return { correcta, opciones };
}
