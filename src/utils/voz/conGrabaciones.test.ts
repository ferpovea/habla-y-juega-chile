import { afterEach, describe, expect, it, vi } from 'vitest';
import { claveFrase, esRSuave, rSuaveApoyada } from './claves';
import { conGrabaciones } from './conGrabaciones';
import type { MotorVoz } from './motor';

const voz = (): MotorVoz => ({ disponible: () => true, hablar: vi.fn(), cancelar: vi.fn() });
const frase = { texto: 'ara', rate: 1, pitch: 1, audio: '/audio/x.mp3' };

function simularAudio(falla: boolean) {
  const creados: string[] = [];
  vi.stubGlobal('Audio', class {
    onended: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(url: string) {
      creados.push(url);
    }
    play() {
      return falla ? Promise.reject(new Error('no existe')) : Promise.resolve();
    }
    pause() {}
  });
  return creados;
}

afterEach(() => vi.unstubAllGlobals());

describe('grabaciones', () => {
  it('usa la grabación y no la voz', async () => {
    const creados = simularAudio(false);
    const base = voz();
    conGrabaciones(base).hablar(frase, vi.fn(), vi.fn());
    await Promise.resolve();
    expect(creados).toEqual(['/audio/x.mp3']);
    expect(base.hablar).not.toHaveBeenCalled();
  });

  it('si el audio falta, sigue hablando con la voz del dispositivo', async () => {
    simularAudio(true);
    const base = voz();
    conGrabaciones(base).hablar(frase, vi.fn(), vi.fn());
    await new Promise(seguir => setTimeout(seguir));
    expect(base.hablar).toHaveBeenCalledOnce();
  });
});

describe('claves y R suave', () => {
  it('distingue la R de un golpe', () => {
    expect(esRSuave(['Pe', 'ra'], 1)).toBe(true);
    expect(esRSuave(['Ra', 'na'], 0)).toBe(false);
    expect(esRSuave(['Pe', 'rro'], 1)).toBe(false);
    expect(esRSuave(['Hon', 'ra'], 1)).toBe(false);
    expect(rSuaveApoyada('ra')).toBe('ara');
  });

  it('forma claves estables para frases', () => {
    expect(claveFrase('¡Vamos con otra!')).toBe('frase:vamos-con-otra');
    expect(claveFrase('Uña')).toBe('frase:unha');
  });
});
