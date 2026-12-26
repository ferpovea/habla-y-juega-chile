import { describe, expect, it } from 'vitest';
import { leerEstrellas, leerProgreso, progresoVacio, registrarLogro } from './progreso';

describe('progreso', () => {
  it('tocar diez veces el mismo botón da una sola estrella', () => {
    let progreso = progresoVacio();
    let estrellas = 0;
    for (let i = 0; i < 10; i++) {
      const r = registrarLogro(progreso, 'r', 'pera', '2026-12-26');
      progreso = r.progreso;
      if (r.estrella) estrellas++;
    }
    expect(estrellas).toBe(1);
  });

  it('al día siguiente la práctica vuelve a dar estrella sin duplicar el logro', () => {
    const uno = registrarLogro(progresoVacio(), 'vocales', 'A', '2026-12-26');
    const dos = registrarLogro(uno.progreso, 'vocales', 'A', '2026-12-27');
    expect(dos.estrella).toBe(true);
    expect(dos.progreso.logros.vocales).toEqual(['A']);
  });

  it('se mantiene al guardar y volver a leer', () => {
    const { progreso } = registrarLogro(progresoVacio(), 'letras', 'm', '2026-12-26');
    expect(leerProgreso(JSON.stringify(progreso))).toEqual(progreso);
  });

  it.each(['', 'null', '{mal', '[]', '{"logros":{"palabras":"x"},"practicas":3}'])('tolera datos dañados: %s', texto => {
    expect(leerProgreso(texto)).toEqual(progresoVacio());
  });

  it('conserva las estrellas que ya había', () => {
    expect(leerEstrellas('42')).toBe(42);
    expect(leerEstrellas('basura')).toBe(0);
    expect(leerEstrellas(null)).toBe(0);
  });
});
