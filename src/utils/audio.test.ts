import { describe, expect, it } from 'vitest';
import { fonetizarSilabaParaVoz } from './audio';

describe('fonetizarSilabaParaVoz', () => {
  it('evita que el motor lea símbolos químicos', () => {
    expect(fonetizarSilabaParaVoz('na')).toBe('ná');
    expect(fonetizarSilabaParaVoz('ca')).toBe('cá');
  });
});
