import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe('motorWeb con speechSynthesis simulado', () => {
  async function preparar(voces: Array<{ name: string; lang: string }>) {
    const dichas: Array<Record<string, unknown>> = [];
    const speechSynthesis = {
      getVoices: () => voces,
      speak: (u: Record<string, unknown>) => dichas.push(u),
      cancel: vi.fn()
    };
    class Frase {
      constructor(public text: string) {}
    }
    vi.stubGlobal('window', { speechSynthesis });
    vi.stubGlobal('SpeechSynthesisUtterance', Frase);
    const { motorWeb } = await import('./motorWeb');
    return { motorWeb, dichas, speechSynthesis };
  }

  const frase = { texto: 'Pera', rate: 0.9, pitch: 1 };

  it('usa la voz chilena y su idioma', async () => {
    const chilena = { name: 'Chile', lang: 'es_CL' };
    const { motorWeb, dichas } = await preparar([{ name: 'US', lang: 'en-US' }, chilena]);
    motorWeb.hablar(frase, vi.fn(), vi.fn());
    expect(dichas[0].voice).toBe(chilena);
    expect(dichas[0].lang).toBe('es-CL');
  });

  it('sin voces pide es-CL, informa el error y cancela', async () => {
    const { motorWeb, dichas, speechSynthesis } = await preparar([]);
    const terminar = vi.fn();
    motorWeb.hablar(frase, vi.fn(), terminar);
    expect(dichas[0].lang).toBe('es-CL');
    (dichas[0].onerror as () => void)();
    expect(terminar).toHaveBeenCalledWith(false);
    motorWeb.cancelar();
    expect(speechSynthesis.cancel).toHaveBeenCalled();
  });
});
