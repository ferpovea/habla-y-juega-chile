import type { Palabra } from '../types';

const PRIMERAS = ['Pera', 'Loro', 'Toro', 'Aro', 'Cara'];

// De fácil a difícil: las de partida y luego por número de sílabas.
export function ordenarRSuave(palabras: Palabra[]): Palabra[] {
  const lugar = (p: Palabra) => {
    const i = PRIMERAS.indexOf(p.palabra);
    return i >= 0 ? i : PRIMERAS.length + p.silabas.length;
  };
  return [...palabras].sort((a, b) => lugar(a) - lugar(b));
}
