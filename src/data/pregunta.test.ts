import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DICCIONARIO_CHILE } from './diccionario';
import { generarPregunta } from './pregunta';
import { SILABARIO_DATA } from './silabarioData';

describe('dibujos', () => {
  it('en 1000 preguntas nunca se repite un dibujo', () => {
    for (let i = 0; i < 1000; i++) {
      const { correcta, opciones } = generarPregunta(DICCIONARIO_CHILE);
      expect(new Set(opciones.map(o => o.apoyoVisual)).size).toBe(3);
      expect(opciones).toContain(correcta);
    }
  });

  it('todos los archivos de dibujo existen', () => {
    const rutas = [
      ...DICCIONARIO_CHILE.map(p => p.apoyoVisual),
      ...SILABARIO_DATA.flatMap(l => l.silabas.map(s => s.emoji))
    ].filter(a => a.startsWith('/'));
    expect(rutas.length).toBeGreaterThan(0);
    expect(rutas.filter(r => !existsSync(`public${r}`))).toEqual([]);
  });
});
