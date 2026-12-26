import { afterEach, describe, expect, it, vi } from 'vitest';
import { reconocedorWeb } from './reconocedorWeb';

interface Falsa {
  lang: string;
  onresult: ((e: unknown) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  abort: () => void;
}

function simular() {
  const sesiones: Falsa[] = [];
  class Reconocimiento {
    lang = '';
    onresult = null;
    onerror = null;
    onend = null;
    abort = vi.fn();
    start() {
      sesiones.push(this as unknown as Falsa);
    }
  }
  vi.stubGlobal('window', { SpeechRecognition: Reconocimiento });
  return sesiones;
}

const resultado = (...textos: string[]) => ({ results: [textos.map(transcript => ({ transcript }))] });

afterEach(() => vi.unstubAllGlobals());

describe('reconocedorWeb', () => {
  it('escucha en el idioma pedido y devuelve las alternativas', async () => {
    const sesiones = simular();
    const escucha = reconocedorWeb.escuchar('es-CL');
    expect(sesiones[0].lang).toBe('es-CL');
    sesiones[0].onresult?.(resultado('pera', 'pela'));
    await expect(escucha).resolves.toEqual(['pera', 'pela']);
  });

  it('al cancelar ignora el resultado que llegue después', async () => {
    const sesiones = simular();
    const escucha = reconocedorWeb.escuchar('es-CL');
    reconocedorWeb.cancelar();
    sesiones[0].onresult?.(resultado('pera'));
    await expect(escucha).rejects.toMatchObject({ tipo: 'cancelado' });
    expect(sesiones[0].abort).toHaveBeenCalled();
  });

  it.each([
    ['not-allowed', 'permiso'],
    ['network', 'red'],
    ['no-speech', 'silencio'],
    ['language-not-supported', 'idioma']
  ])('el error %s es de tipo %s', async (error, tipo) => {
    const sesiones = simular();
    const escucha = reconocedorWeb.escuchar('es-CL');
    sesiones[0].onerror?.({ error });
    await expect(escucha).rejects.toMatchObject({ tipo });
  });

  it('avisa si el equipo no tiene reconocimiento', async () => {
    vi.stubGlobal('window', {});
    await expect(reconocedorWeb.escuchar('es-CL')).rejects.toMatchObject({ tipo: 'no_disponible' });
  });
});
