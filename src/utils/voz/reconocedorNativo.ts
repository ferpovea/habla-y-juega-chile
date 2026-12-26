import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { FalloEscucha, type ErrorEscucha, type Reconocedor } from './reconocedor';

// El plugin informa los errores solo como texto en inglés.
function tipoDeError(mensaje: string): ErrorEscucha {
  if (/permission/i.test(mensaje)) return 'permiso';
  if (/network|server/i.test(mensaje)) return 'red';
  if (/no match|no speech/i.test(mensaje)) return 'silencio';
  // Los códigos de idioma no disponible llegan con este texto genérico
  if (/didn't understand/i.test(mensaje)) return 'idioma';
  return 'otro';
}

let cancelarActual: (() => void) | null = null;

export const reconocedorNativo: Reconocedor = {
  async disponible() {
    try {
      return (await SpeechRecognition.available()).available;
    } catch {
      return false;
    }
  },

  escuchar(idioma) {
    cancelarActual?.();
    return new Promise<string[]>((resolver, rechazar) => {
      let cerrada = false;
      cancelarActual = () => {
        cerrada = true;
        cancelarActual = null;
        rechazar(new FalloEscucha('cancelado'));
        SpeechRecognition.stop().catch(() => {});
      };

      (async () => {
        let permiso = (await SpeechRecognition.checkPermissions()).speechRecognition;
        if (permiso !== 'granted') permiso = (await SpeechRecognition.requestPermissions()).speechRecognition;
        if (permiso !== 'granted') throw new FalloEscucha('permiso');
        if (cerrada) return;
        const { matches } = await SpeechRecognition.start({
          language: idioma,
          maxResults: 5,
          partialResults: false,
          popup: false
        });
        if (cerrada) return;
        cerrada = true;
        cancelarActual = null;
        if (matches?.length) resolver(matches);
        else rechazar(new FalloEscucha('silencio'));
      })().catch(error => {
        if (cerrada) return;
        cerrada = true;
        cancelarActual = null;
        rechazar(error instanceof FalloEscucha ? error : new FalloEscucha(tipoDeError(String(error?.message ?? error))));
      });
    });
  },

  cancelar() {
    cancelarActual?.();
  }
};
