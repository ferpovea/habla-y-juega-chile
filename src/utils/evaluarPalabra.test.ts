import { describe, expect, it } from 'vitest';
import { evaluarPalabra, normalizar } from './evaluarPalabra';

describe('evaluarPalabra', () => {
  it.each([
    ['Mamá', 'a', 'distinta'],
    ['Pájaro', 'pajaro', 'correcta'],
    ['Palta', 'la palta', 'correcta'],
    ['Zapato', 'sapato', 'correcta'],
    ['Hallulla', 'ayuya', 'correcta'],
    ['Pera', 'pela', 'casi'],
    ['Perro', 'pero', 'casi'],
    ['Sol', 'solo', 'distinta'],
    ['Uña', 'una', 'distinta'],
    ['Palta', '', 'no_escuchada'],
    ['Pera', 'peda', 'casi'],
    ['Pera', 'perra', 'casi'],
    ['Vaca', '¡Baca!', 'correcta'],
    ['Lado', 'dado', 'distinta']
  ])('%s dicho como "%s" es %s', (esperada, reconocida, resultado) => {
    expect(evaluarPalabra(reconocida, esperada).resultado).toBe(resultado);
  });

  it('usa la mejor alternativa', () => {
    expect(evaluarPalabra(['falta', 'palta'], 'Palta').resultado).toBe('correcta');
  });

  it('no convierte en acierto un cambio de R que fue lo más probable', () => {
    expect(evaluarPalabra(['pela', 'pera'], 'Pera').resultado).toBe('casi');
  });

  it('sin alternativas no escuchó nada', () => {
    expect(evaluarPalabra([], 'Pera').resultado).toBe('no_escuchada');
  });

  it('conserva la Ñ al normalizar', () => {
    expect(normalizar('¡ÑANDÚ!')).toBe('ñandu');
  });
});
