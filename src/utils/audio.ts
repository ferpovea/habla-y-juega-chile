import { Palabra } from '../types';
import { detener, reproducir, silenciar, type Motivo, type OpcionesSecuencia, type Parte } from './voz/secuencia';

export { alTerminarVoz, hayVoz, type Motivo } from './voz/secuencia';

class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = true;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleSound(enabled?: boolean): boolean {
    if (enabled !== undefined) {
      this.soundEnabled = enabled;
    } else {
      this.soundEnabled = !this.soundEnabled;
    }
    // El silencio también apaga la voz
    silenciar(!this.soundEnabled);
    return this.soundEnabled;
  }

  public isEnabled(): boolean {
    return this.soundEnabled;
  }

  public playPop() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // AudioContext fallback
    }
  }

  public playSuccess() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const noteTime = now + idx * 0.09;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, noteTime);

        gain.gain.setValueAtTime(0, noteTime);
        gain.gain.linearRampToValueAtTime(0.25, noteTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(noteTime);
        osc.stop(noteTime + 0.32);
      });
    } catch {
      // AudioContext fallback
    }
  }

  public playCheer() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const chords = [
        [523.25, 659.25, 783.99], // C
        [587.33, 739.99, 880.00], // D
        [659.25, 830.61, 987.77], // E
        [783.99, 987.77, 1318.51] // G
      ];
      const now = ctx.currentTime;

      chords.forEach((chord, i) => {
        const t = now + i * 0.12;
        chord.forEach(freq => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(t);
          osc.stop(t + 0.42);
        });
      });
    } catch {
      // AudioContext fallback
    }
  }

  public playGentleEncouragement() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(392, now); // G4
      osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.2); // C5

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // AudioContext fallback
    }
  }

  public playMotorRumble() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(220, now + 0.4);
      osc.frequency.linearRampToValueAtTime(180, now + 0.8);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.9);
    } catch {
      // AudioContext fallback
    }
  }

  public playHorseCloc() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.15, 0.3].forEach(t => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const strike = now + t;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(350, strike);
        osc.frequency.exponentialRampToValueAtTime(120, strike + 0.06);

        gain.gain.setValueAtTime(0.3, strike);
        gain.gain.exponentialRampToValueAtTime(0.001, strike + 0.06);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(strike);
        osc.stop(strike + 0.07);
      });
    } catch {
      // AudioContext fallback
    }
  }
}

export const soundEffects = new SoundSynthesizer();

// ==========================================
// SÍNTESIS DE VOZ (TEXT-TO-SPEECH)
// ==========================================
function normalizeSpeechTextForTTS(text: string): string {
  const replacements: Record<string, string> = {
    machi: 'ma chi',
    palqui: 'pal qui',
    emboque: 'em bo que'
  };

  let normalized = text;
  Object.entries(replacements).forEach(([pattern, replacement]) => {
    normalized = normalized.replace(new RegExp(`\\b${pattern}\\b`, 'gi'), replacement);
  });

  return normalized;
}

export interface OpcionesVoz extends OpcionesSecuencia {
  rate?: number;
  pitch?: number;
}

const parteTexto = (texto: string, rate = 0.9, pitch = 1.04): Parte => ({
  texto: normalizeSpeechTextForTTS(texto),
  rate,
  pitch
});

// Fonetización segura que impide la lectura de elementos químicos como Sodio, Calcio, etc.
const parteSilaba = (silaba: string, rate = 0.84): Parte => ({
  texto: silaba.includes(' ') ? silaba : fonetizarSilabaParaVoz(silaba),
  rate,
  pitch: 1.04
});

export interface FraseSecuencia {
  texto: string;
  esSilaba?: boolean;
  rate?: number;
  pitch?: number;
  pausaDespues?: number;
}

// Varias frases seguidas: cualquier otra reproducción cancela las que faltan.
export function speakSequence(partes: FraseSecuencia[], opciones?: OpcionesSecuencia) {
  reproducir(
    partes.map(p => ({
      ...(p.esSilaba ? parteSilaba(p.texto, p.rate) : parteTexto(p.texto, p.rate, p.pitch)),
      pausaDespues: p.pausaDespues
    })),
    opciones
  );
}

export function speakText(text: string, options?: OpcionesVoz) {
  reproducir([parteTexto(text, options?.rate, options?.pitch)], options);
}

/**
 * Normaliza y fonetiza una sílaba individual para que los motores de síntesis
 * de voz (SpeechSynthesis / Google TTS) la pronuncien ESTRICTAMENTE como sílaba en español
 * y NUNCA la interpreten como símbolo químico o abreviatura (ej: "na" como "sodio" [Na],
 * "ca" como "calcio" [Ca], "fe" como "hierro" [Fe], "in" como "indio" [In], "al" como "aluminio" [Al], etc.).
 */
export function fonetizarSilabaParaVoz(s: string): string {
  if (!s) return '';
  const sil = s.trim().toLowerCase();

  // Diccionario prioritario de excepciones químicas y abreviaturas que TTS normaliza
  const MAPA_EXCEPCIONES: Record<string, string> = {
    au: 'au', // Diptongo de Auto: mantener "au" sin separar ni acentuar
    na: 'ná', // Natrium -> Evita que diga "sodio"
    ca: 'cá', // Calcium -> Evita que diga "calcio"
    fe: 'fé', // Ferrum -> Evita que diga "hierro"
    al: 'ál', // Aluminium -> Evita que diga "aluminio"
    in: 'ín', // Indium / Inches -> Evita "indio" o "pulgadas"
    co: 'có', // Cobalt / Compañía -> Evita "cobalto"
    cu: 'cú', // Cuprum -> Evita "cobre"
    ba: 'bá', // Barium -> Evita "bario"
    be: 'bé', // Beryllium -> Evita "berilio"
    la: 'lá', // Lanthanum / Louisiana -> Evita "lantano"
    li: 'lí', // Lithium -> Evita "litio"
    mo: 'mó', // Molybdenum -> Evita "molibdeno"
    ne: 'né', // Neon -> Evita "neón"
    ni: 'ní', // Nickel -> Evita "níquel"
    no: 'nó', // Nobelium / Número -> Evita "número"
    os: 'ós', // Osmium -> Evita "osmio"
    pa: 'pá', // Pascal / Protactinium -> Evita "pascales"
    po: 'pó', // Polonium -> Evita "polonio"
    ra: 'rá', // Radium -> Evita "radio"
    ru: 'rú', // Ruthenium -> Evita "rutenio"
    se: 'sé', // Selenium -> Evita "selenio"
    si: 'sí', // Silicon -> Evita "silicio"
    ta: 'tá', // Tantalum -> Evita "tantalio"
    te: 'té', // Tellurium -> Evita "telurio"
    ti: 'tí', // Titanium -> Evita "titanio"
    as: 'ás', // Arsenic -> Evita "arsénico"
    at: 'át', // Astatine -> Evita "astato"
    he: 'e', // La H inicial es muda en español
    ha: 'a',
    hi: 'i',
    ho: 'o',
    hu: 'u',
    da: 'dá',
    de: 'dé',
    di: 'dí',
    do: 'dó',
    du: 'dú',
    ga: 'gá',
    go: 'gó',
    gu: 'gú',
    ja: 'já',
    je: 'jé',
    ji: 'jí',
    jo: 'jó',
    ju: 'jú',
    ma: 'má',
    me: 'mé',
    mi: 'mí',
    mu: 'mú',
    pi: 'pí',
    pe: 'pé',
    pu: 'pú',
    sa: 'sá',
    so: 'só',
    su: 'sú',
    va: 'vá',
    ve: 'vé',
    vi: 'ví',
    vo: 'vó',
    vu: 'vú',
    ya: 'yá',
    ye: 'yé',
    yo: 'yó',
    yu: 'yú',
    za: 'zá',
    zo: 'zó',
    zu: 'zú'
  };

  if (MAPA_EXCEPCIONES[sil]) {
    return MAPA_EXCEPCIONES[sil];
  }

  // "re" se mantiene sin tilde para que suene como la nota musical.
  if (sil === 're') {
    return sil;
  }

  // Si ya tiene tilde ortográfica, está 100% libre de colisión con símbolos químicos
  if (/[áéíóú]/.test(sil)) {
    return sil;
  }

  // Regla fonética general: acentuar la vocal principal del núcleo silábico
  // Diptongos: Vocal abierta (a, e, o) + vocal cerrada (i, u)
  if (/([aeo])([iu])/.test(sil)) {
    return sil.replace(/([aeo])([iu])/, (_, v1, v2) => {
      const acc: Record<string, string> = { a: 'á', e: 'é', o: 'ó' };
      return (acc[v1] || v1) + v2;
    });
  }
  // Vocal cerrada (i, u) + vocal abierta (a, e, o)
  if (/([iu])([aeo])/.test(sil)) {
    return sil.replace(/([iu])([aeo])/, (_, v1, v2) => {
      const acc: Record<string, string> = { a: 'á', e: 'é', o: 'ó' };
      return v1 + (acc[v2] || v2);
    });
  }
  // Dos vocales cerradas (ui, iu)
  if (/([iu])([iu])/.test(sil)) {
    return sil.replace(/([iu])([iu])/, (_, v1, v2) => {
      const acc: Record<string, string> = { i: 'í', u: 'ú' };
      return v1 + (acc[v2] || v2);
    });
  }

  // Vocal única en la sílaba
  const mapVocal: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  for (let i = sil.length - 1; i >= 0; i--) {
    const char = sil[i];
    if (mapVocal[char]) {
      return sil.substring(0, i) + mapVocal[char] + sil.substring(i + 1);
    }
  }

  return sil;
}

// Reproduce una sílaba individual
export function speakSyllable(syllable: string, options?: OpcionesVoz) {
  reproducir([parteSilaba(syllable, options?.rate)], options);
}

export function stopSpeaking() {
  detener();
}

export function speakWordSlow(
  palabra: Palabra,
  onEnd?: () => void,
  options?: { includeFullWordAfter?: boolean; onSettled?: (motivo: Motivo) => void }
) {
  const lenta = palabra.id === 'copihue';
  // Cada sílaba por separado para mantener el idioma español.
  const partes: FraseSecuencia[] = palabra.silabas.map((silaba, i) => ({
    texto: palabra.silabasVoz?.[i] || silaba,
    esSilaba: true,
    rate: lenta ? 0.7 : 0.84,
    pausaDespues: 180
  }));
  if (options?.includeFullWordAfter ?? true) {
    partes[partes.length - 1].pausaDespues = 350;
    partes.push({ texto: palabra.textoPronunciacion, rate: lenta ? 0.7 : 0.88, pitch: 1.02 });
  }
  speakSequence(partes, { onEnd, onSettled: options?.onSettled });
}

// ==========================================
// RECONOCIMIENTO DE VOZ (SPEECH-TO-TEXT)
// ==========================================
// Type definitions for Web Speech Recognition
export interface SpeechRecognitionResultItem {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionHelperState {
  isSupported: boolean;
  isListening: boolean;
  transcript: string;
  error: string | null;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return !!(win.SpeechRecognition || win.webkitSpeechRecognition);
}

// Compara la palabra dicha con la esperada considerando fonética infantil
export function evaluateSpokenWord(spoken: string, target: string): {
  isMatch: boolean;
  similarity: number;
  detectedText: string;
  feedback: string;
} {
  const cleanSpoken = spoken.toLowerCase().trim();
  const cleanTarget = target.toLowerCase().trim();

  if (!cleanSpoken) {
    return {
      isMatch: false,
      similarity: 0,
      detectedText: '',
      feedback: '¡No te escuché bien! Toca el micrófono y dilo fuerte.'
    };
  }

  // Coincidencia directa o si incluye la palabra
  if (cleanSpoken.includes(cleanTarget) || cleanTarget.includes(cleanSpoken)) {
    return {
      isMatch: true,
      similarity: 1.0,
      detectedText: cleanSpoken,
      feedback: '¡Seco! ¡Lo dijiste perfecto!'
    };
  }

  // Tolerancia fonoaudiológica para niños de 4 años (sustituciones comunes de R: l, d, g)
  const targetNormalized = cleanTarget
    .replace(/rr/g, 'r')
    .replace(/l/g, 'r')
    .replace(/d/g, 'r');
  const spokenNormalized = cleanSpoken
    .replace(/rr/g, 'r')
    .replace(/l/g, 'r')
    .replace(/d/g, 'r');

  if (targetNormalized === spokenNormalized || spokenNormalized.includes(targetNormalized)) {
    return {
      isMatch: true,
      similarity: 0.85,
      detectedText: cleanSpoken,
      feedback: '¡Casi perfecto! Estás practicando súper bien la lengua.'
    };
  }

  return {
    isMatch: false,
    similarity: 0.4,
    detectedText: cleanSpoken,
    feedback: `Dijiste "${cleanSpoken}". ¡Intentémoslo de nuevo juntos!`
  };
}
