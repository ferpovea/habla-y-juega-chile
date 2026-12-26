import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { codigoIdioma, elegirVoz } from './elegirVoz';
import type { MotorVoz } from './motor';

interface VozElegida {
  indice: number;
  lang: string;
}

let vozElegida: Promise<VozElegida | null> | null = null;

// El motor de Android tarda un momento en iniciar, por eso se reintenta.
async function buscarVoz(intentos = 4): Promise<VozElegida | null> {
  for (let i = 0; i < intentos; i++) {
    try {
      const { voices } = await TextToSpeech.getSupportedVoices();
      // Las voces locales primero: funcionan sin internet.
      const lista = voices
        .map((v, indice) => ({ indice, lang: v.lang, name: v.voiceURI, local: v.localService }))
        .sort((a, b) => Number(b.local) - Number(a.local));
      const elegida = elegirVoz(lista);
      if (elegida) return { indice: elegida.indice, lang: elegida.lang };
    } catch {
      // Aún no está listo
    }
    await new Promise(seguir => setTimeout(seguir, 500));
  }
  return null;
}

function obtenerVoz() {
  vozElegida ??= buscarVoz().then(voz => {
    if (!voz) vozElegida = null;
    return voz;
  });
  return vozElegida;
}

// Cada cancelación invalida las frases que todavía esperaban la voz.
let turno = 0;

export const motorNativo: MotorVoz = {
  disponible: () => true,

  async comprobar() {
    return (await obtenerVoz()) !== null;
  },

  async instalarVoz() {
    vozElegida = null;
    await TextToSpeech.openInstall();
  },

  async hablar(frase, alEmpezar, terminar) {
    const miTurno = ++turno;
    try {
      const voz = await obtenerVoz();
      if (miTurno !== turno) return;
      alEmpezar();
      await TextToSpeech.speak({
        text: frase.texto,
        lang: voz ? codigoIdioma(voz.lang) : 'es-CL',
        rate: frase.rate,
        pitch: frase.pitch,
        ...(voz ? { voice: voz.indice } : {})
      });
      terminar(true);
    } catch {
      terminar(false);
    }
  },

  cancelar() {
    turno++;
    TextToSpeech.stop().catch(() => {});
  }
};
