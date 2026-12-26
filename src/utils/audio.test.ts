import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  alTerminarVoz,
  fonetizarSilabaParaVoz,
  soundEffects,
  speakSequence,
  speakText,
  stopSpeaking
} from './audio';
import { DICCIONARIO_CHILE } from '../data/diccionario';
import { codigoIdioma, elegirVoz } from './voz/elegirVoz';
import type { MotorVoz } from './voz/motor';
import { usarMotor } from './voz/secuencia';

// Motor simulado: cada frase queda pendiente hasta que la prueba la termina.
function motorSimulado() {
  const dichas: string[] = [];
  let terminar: ((bien: boolean) => void) | null = null;
  const motor: MotorVoz & { dichas: string[]; terminar: (bien?: boolean) => void; canceladas: number } = {
    dichas,
    canceladas: 0,
    disponible: () => true,
    hablar(frase, alEmpezar, fin) {
      dichas.push(frase.texto);
      terminar = fin;
      alEmpezar();
    },
    cancelar() {
      motor.canceladas++;
    },
    terminar(bien = true) {
      terminar?.(bien);
    }
  };
  return motor;
}

let motor = motorSimulado();

beforeEach(() => {
  vi.useFakeTimers();
  motor = motorSimulado();
  usarMotor(motor);
});

afterEach(() => {
  stopSpeaking();
  soundEffects.toggleSound(true);
  vi.useRealTimers();
});

describe('fonetizarSilabaParaVoz', () => {
  it('evita que el motor lea símbolos químicos', () => {
    expect(fonetizarSilabaParaVoz('na')).toBe('ná');
    expect(fonetizarSilabaParaVoz('ca')).toBe('cá');
  });

  it('no envía textos que el motor deletrea (loj → "ele, o con acento, jota")', () => {
    const casos = {
      loj: 'loj', tro: 'tro', fru: 'fru', char: 'char', ár: 'har', or: 'hor', em: 'hem', om: 'hom', ul: 'hul', u: 'hu', i: 'hí',
      rro: 'ró', rra: 'rá', rrón: 'rón', rril: 'ríl', lla: 'yá', lle: 'yé', llu: 'yú', gle: 'glé', dra: 'drá'
    };
    for (const [silaba, voz] of Object.entries(casos)) expect(fonetizarSilabaParaVoz(silaba), silaba).toBe(voz);
  });

  it('no envía sílabas que se leen como palabras en inglés (to → "tu")', () => {
    for (const [silaba, voz] of Object.entries({ to: 'tó', jo: 'jó', ran: 'rán', gun: 'gún', con: 'cón', us: 'ús' })) {
      expect(fonetizarSilabaParaVoz(silaba), silaba).toBe(voz);
    }
  });

  it('en todas las palabras, solo quedan sin tilde las sílabas comprobadas', () => {
    const sinTilde = DICCIONARIO_CHILE.flatMap(p => p.silabas)
      .map(fonetizarSilabaParaVoz)
      .filter(voz => !/[áéíóú]/.test(voz));
    const comprobadas = ['au', 're', 'loj', 'tro', 'fru', 'char', 'rey', 'im', 'hem', 'har', 'hor', 'hom', 'hul', 'hu'];
    expect(sinTilde.filter(voz => !comprobadas.includes(voz))).toEqual([]);
  });
});

describe('sílabas con R suave', () => {
  it('dice la sílaba que se ve, sin una "a" delante', () => {
    speakSequence(['ra', 're', 'ri', 'ro', 'ru'].map(texto => ({ texto, esSilaba: true, rSuave: true })));
    for (let i = 0; i < 5; i++) {
      motor.terminar();
      vi.advanceTimersByTime(1000);
    }
    expect(motor.dichas).toEqual(['rá', 're', 'rí', 'ró', 'rú']);
  });
});

describe('voz cancelable', () => {
  it('encadena las partes y avisa al terminar', () => {
    const onEnd = vi.fn();
    const onSettled = vi.fn();
    speakSequence([{ texto: 'uno', pausaDespues: 100 }, { texto: 'dos' }], { onEnd, onSettled });
    motor.terminar();
    vi.advanceTimersByTime(100);
    motor.terminar();
    expect(motor.dichas).toEqual(['uno', 'dos']);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(onSettled).toHaveBeenCalledExactlyOnceWith('fin');
  });

  it('una reproducción nueva corta la secuencia anterior (doble toque)', () => {
    const onEnd = vi.fn();
    const onSettled = vi.fn();
    speakSequence([{ texto: 'pe', pausaDespues: 100 }, { texto: 'ra' }], { onEnd, onSettled });
    const finViejo = motor.terminar;
    motor.terminar();
    speakText('palta');
    vi.advanceTimersByTime(5000);
    finViejo();
    expect(motor.dichas).toEqual(['pe', 'palta']);
    expect(onEnd).not.toHaveBeenCalled();
    expect(onSettled).toHaveBeenCalledExactlyOnceWith('cancelado');
  });

  it('un error no encadena y avisa una vez', () => {
    const onEnd = vi.fn();
    const onSettled = vi.fn();
    speakSequence([{ texto: 'uno' }, { texto: 'dos' }], { onEnd, onSettled });
    motor.terminar(false);
    motor.terminar(false);
    expect(motor.dichas).toEqual(['uno']);
    expect(onEnd).not.toHaveBeenCalled();
    expect(onSettled).toHaveBeenCalledExactlyOnceWith('error');
  });

  it('sigue si el motor nunca avisa el final', () => {
    const onEnd = vi.fn();
    speakText('hola', { onEnd });
    vi.advanceTimersByTime(10000);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('en silencio no habla, pero la secuencia avanza', () => {
    soundEffects.toggleSound(false);
    const onEnd = vi.fn();
    speakSequence([{ texto: 'uno' }, { texto: 'dos' }], { onEnd });
    vi.advanceTimersByTime(2000);
    expect(motor.dichas).toEqual([]);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('silenciar a mitad de frase la detiene sin dejarla pegada', () => {
    const onEnd = vi.fn();
    speakText('una frase larga', { onEnd });
    soundEffects.toggleSound(false);
    expect(motor.canceladas).toBeGreaterThan(0);
    vi.advanceTimersByTime(1000);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('alTerminarVoz espera la frase en curso y se descarta si la interrumpen', () => {
    const pregunta = vi.fn();
    speakText('guía');
    alTerminarVoz(pregunta);
    expect(pregunta).not.toHaveBeenCalled();
    motor.terminar();
    expect(pregunta).toHaveBeenCalledTimes(1);

    const descartada = vi.fn();
    speakText('guía');
    alTerminarVoz(descartada);
    stopSpeaking();
    expect(descartada).not.toHaveBeenCalled();
  });
});

describe('elegirVoz', () => {
  const voz = (lang: string, name = `Voz ${lang}`) => ({ lang, name });

  it('prefiere la chilena aunque la mexicana sea natural', () => {
    const elegida = elegirVoz([voz('es-MX', 'Microsoft Dalia Online (Natural)'), voz('es-CL')]);
    expect(elegida?.lang).toBe('es-CL');
  });

  it('sin chilena elige una latinoamericana antes que España', () => {
    expect(elegirVoz([voz('es-ES', 'Natural'), voz('es_US')])?.lang).toBe('es_US');
  });

  it('prefiere las naturales dentro del grupo', () => {
    const elegida = elegirVoz([voz('es-MX'), voz('es-CO', 'Salome Online (Natural)')]);
    expect(elegida?.lang).toBe('es-CO');
  });

  it('nunca elige una voz en inglés', () => {
    expect(elegirVoz([voz('en-US', 'Google US English'), voz('en-CL')])).toBeNull();
  });

  it('normaliza el código de idioma', () => {
    expect(codigoIdioma('es_cl')).toBe('es-CL');
    expect(codigoIdioma('es-419')).toBe('es-419');
  });
});
