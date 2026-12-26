import { describe, expect, it } from 'vitest';
import { FRASES, frase } from './frases';

const todas = Object.values(FRASES).flat() as string[];

describe('frases', () => {
  it('no supone género ni usa términos a evitar', () => {
    const evitar = /sec[oa]\b|amiguit[oa]|list[oa]\b|we[oó]n|la raja|caleta|flaite|cuico|indio|¡malo|hablas mal/i;
    expect(todas.filter(f => evitar.test(f))).toEqual([]);
  });

  it('usa a lo más un modismo por frase', () => {
    const modismos = /bacán|te pasaste|al tiro|cachai|\bpo\b|harto|fome/gi;
    expect(todas.filter(f => (f.match(modismos)?.length ?? 0) > 1)).toEqual([]);
  });

  it('no repite la frase anterior', () => {
    let previa = frase('acierto');
    for (let i = 0; i < 200; i++) {
      const nueva = frase('acierto');
      expect(nueva).not.toBe(previa);
      previa = nueva;
    }
  });
});
