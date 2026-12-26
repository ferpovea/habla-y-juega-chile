import type { MotorVoz } from './motor';

// Reproduce primero la grabación; si falta o falla, usa la voz del dispositivo.
export function conGrabaciones(voz: MotorVoz): MotorVoz {
  let actual: HTMLAudioElement | null = null;

  const soltar = () => {
    if (!actual) return;
    actual.onended = null;
    actual.onerror = null;
    actual.pause();
    actual = null;
  };

  return {
    ...voz,
    hablar(frase, alEmpezar, terminar) {
      soltar();
      if (!frase.audio || typeof Audio === 'undefined') {
        voz.hablar(frase, alEmpezar, terminar);
        return;
      }
      const audio = new Audio(frase.audio);
      actual = audio;
      const respaldo = () => {
        if (actual !== audio) return;
        soltar();
        if (voz.disponible()) voz.hablar(frase, alEmpezar, terminar);
        else terminar(false);
      };
      audio.onended = () => {
        if (actual !== audio) return;
        soltar();
        terminar(true);
      };
      audio.onerror = respaldo;
      Promise.resolve(audio.play()).then(() => {
        if (actual === audio) alEmpezar();
      }, respaldo);
    },
    cancelar() {
      soltar();
      voz.cancelar();
    }
  };
}
