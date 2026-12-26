import { FalloEscucha, type ErrorEscucha, type Reconocedor } from './reconocedor';

interface SesionWeb {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function claseReconocimiento(): (new () => SesionWeb) | undefined {
  if (typeof window === 'undefined') return undefined;
  const win = window as unknown as {
    SpeechRecognition?: new () => SesionWeb;
    webkitSpeechRecognition?: new () => SesionWeb;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition;
}

const ERRORES: Record<string, ErrorEscucha> = {
  'not-allowed': 'permiso',
  'service-not-allowed': 'permiso',
  'audio-capture': 'permiso',
  network: 'red',
  'no-speech': 'silencio',
  'language-not-supported': 'idioma',
  aborted: 'cancelado'
};

let cancelarActual: (() => void) | null = null;

export const reconocedorWeb: Reconocedor = {
  async disponible() {
    return !!claseReconocimiento();
  },

  escuchar(idioma) {
    const Clase = claseReconocimiento();
    if (!Clase) return Promise.reject(new FalloEscucha('no_disponible'));
    cancelarActual?.();

    return new Promise<string[]>((resolver, rechazar) => {
      const sesion = new Clase();
      sesion.lang = idioma;
      sesion.continuous = false;
      sesion.interimResults = false;
      sesion.maxAlternatives = 5;

      let cerrada = false;
      const cerrar = (accion: () => void) => {
        if (cerrada) return;
        cerrada = true;
        cancelarActual = null;
        accion();
      };

      sesion.onresult = e => {
        const alternativas = Array.from(e.results[0], a => a.transcript);
        cerrar(() => resolver(alternativas));
      };
      sesion.onerror = e => cerrar(() => rechazar(new FalloEscucha(ERRORES[e.error] ?? 'otro')));
      sesion.onend = () => cerrar(() => rechazar(new FalloEscucha('silencio')));

      cancelarActual = () => {
        cerrar(() => rechazar(new FalloEscucha('cancelado')));
        sesion.abort();
      };

      try {
        sesion.start();
      } catch {
        cerrar(() => rechazar(new FalloEscucha('otro')));
      }
    });
  },

  cancelar() {
    cancelarActual?.();
  }
};
