import { codigoIdioma, elegirVoz } from './elegirVoz';
import type { MotorVoz } from './motor';

const haySintesis = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let vocesGuardadas: SpeechSynthesisVoice[] = [];

function cargarVoces(): SpeechSynthesisVoice[] {
  if (!haySintesis()) return [];
  try {
    const voces = window.speechSynthesis.getVoices();
    if (voces && voces.length > 0) vocesGuardadas = voces;
  } catch {
    // Algunos navegadores fallan al consultar las voces antes de estar listos
  }
  return vocesGuardadas;
}

if (haySintesis()) {
  cargarVoces();
  window.speechSynthesis.onvoiceschanged = () => {
    cargarVoces();
  };
}

// Chrome puede descartar los eventos si la frase se libera de memoria antes de terminar.
let fraseActual: SpeechSynthesisUtterance | null = null;

export const motorWeb: MotorVoz = {
  disponible: haySintesis,

  hablar(frase, alEmpezar, terminar) {
    const utterance = new SpeechSynthesisUtterance(frase.texto);
    const voz = elegirVoz(cargarVoces());
    if (voz) utterance.voice = voz;
    utterance.lang = voz ? codigoIdioma(voz.lang) : 'es-CL';
    utterance.rate = frase.rate;
    utterance.pitch = frase.pitch;
    utterance.onstart = alEmpezar;
    utterance.onend = () => terminar(true);
    utterance.onerror = () => terminar(false);
    fraseActual = utterance;
    window.speechSynthesis.speak(fraseActual);
  },

  cancelar() {
    if (haySintesis()) window.speechSynthesis.cancel();
  }
};
