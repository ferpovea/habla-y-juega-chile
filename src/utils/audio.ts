import { Palabra } from '../types';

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
// ==========================================
// SÍNTESIS DE VOZ (TEXT-TO-SPEECH) - ESPAÑOL NEUTRO LATINOAMERICANO
// ==========================================
let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      cachedVoices = voices;
    }
  } catch {
    // Ignore speech synthesis access errors
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

// Verifica de manera estricta que una voz sea en español
function isStrictlySpanish(v: SpeechSynthesisVoice): boolean {
  if (!v) return false;
  const lang = (v.lang || '').toLowerCase();
  const name = (v.name || '').toLowerCase();
  
  // Descartar si el idioma es explícitamente inglés o no español
  if (lang.startsWith('en') || lang.startsWith('pt') || lang.startsWith('fr') || lang.startsWith('de') || lang.startsWith('it')) {
    return false;
  }
  
  return (
    lang.startsWith('es') ||
    lang.startsWith('spa') ||
    name.includes('spanish') ||
    name.includes('español') ||
    name.includes('espanol')
  );
}

export function getBestSpanishVoice(): SpeechSynthesisVoice | null {
  const currentVoices = (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.getVoices().length > 0)
    ? window.speechSynthesis.getVoices()
    : (cachedVoices.length > 0 ? cachedVoices : loadVoices());

  if (!currentVoices || currentVoices.length === 0) return null;

  // Filtrar ÚNICAMENTE voces en español (NUNCA usar voces en inglés)
  const spanishVoices = currentVoices.filter(isStrictlySpanish);
  if (spanishVoices.length === 0) {
    return null; // Devolver null para que el navegador use su motor en español por utterance.lang
  }

  const clean = (s: string) => (s || '').toLowerCase();
  const isFemaleSpanishVoice = (v: SpeechSynthesisVoice) => {
    const name = clean(v.name);
    return name.includes('female') || name.includes('mujer') ||
      ['ana', 'carmen', 'dalia', 'elena', 'francisca', 'helena', 'isabel', 'laura', 'luciana', 'maria', 'monica', 'paloma', 'paulina', 'rocio', 'salma', 'salome', 'sabina', 'sofia', 'ximena'].some(namePart => name.includes(namePart));
  };
  const preferredSpanishVoices = [
    ...spanishVoices.filter(isFemaleSpanishVoice),
    ...spanishVoices.filter(v => !isFemaleSpanishVoice(v))
  ];

  // Voces de alta calidad / neuronales / naturales
  const isHighQuality = (v: SpeechSynthesisVoice) => {
    const name = clean(v.name);
    return (
      name.includes('natural') ||
      name.includes('neural') ||
      name.includes('online') ||
      name.includes('premium') ||
      name.includes('google') ||
      name.includes('enhanced') ||
      name.includes('dalia') ||
      name.includes('jorge') ||
      name.includes('salome') ||
      name.includes('salma') ||
      name.includes('sabina') ||
      name.includes('paulina') ||
      name.includes('paloma') ||
      name.includes('monica') ||
      name.includes('francisca')
    );
  };

  const isRobotic = (v: SpeechSynthesisVoice) => {
    const name = clean(v.name);
    return name.includes('espeak') || name.includes('whisper');
  };

  // 1. MÁXIMA PRIORIDAD: Español Neutro Latinoamericano de Alta Calidad (es-419, es-MX, es-US, es-CO)
  const latamNeutralHQ = preferredSpanishVoices.find(v => {
    const l = (v.lang || '').toUpperCase();
    const n = clean(v.name);
    const isLatamNeutralLang = l.includes('419') || l.includes('MX') || l.includes('US') || l.includes('CO') ||
      n.includes('mexico') || n.includes('méxico') || n.includes('estados unidos') || n.includes('colombia') || n.includes('latina') || n.includes('latin');
    return isLatamNeutralLang && isHighQuality(v) && !isRobotic(v);
  });
  if (latamNeutralHQ) return latamNeutralHQ;

  // 2. Español Neutro Latinoamericano estándar (es-419, es-MX, es-US, es-CO)
  const latamNeutral = preferredSpanishVoices.find(v => {
    const l = (v.lang || '').toUpperCase();
    const n = clean(v.name);
    return (l.includes('419') || l.includes('MX') || l.includes('US') || l.includes('CO') ||
      n.includes('mexico') || n.includes('méxico') || n.includes('latina') || n.includes('latin')) && !isRobotic(v);
  });
  if (latamNeutral) return latamNeutral;

  // 3. Voz Chilena o de otros países de Latinoamérica de alta calidad
  const otherLatamHQ = preferredSpanishVoices.find(v => {
    const l = (v.lang || '').toUpperCase();
    const n = clean(v.name);
    return (l.includes('CL') || l.includes('AR') || l.includes('PE') || n.includes('chile') || n.includes('argentina')) && isHighQuality(v) && !isRobotic(v);
  });
  if (otherLatamHQ) return otherLatamHQ;

  // 4. Voz Chilena o de otros países de Latinoamérica estándar
  const otherLatam = preferredSpanishVoices.find(v => {
    const l = (v.lang || '').toUpperCase();
    const n = clean(v.name);
    return (l.includes('CL') || l.includes('AR') || l.includes('PE') || n.includes('chile') || n.includes('argentina')) && !isRobotic(v);
  });
  if (otherLatam) return otherLatam;

  // 5. Cualquier voz en español de alta calidad no robótica
  const anySpanishHQ = preferredSpanishVoices.find(v => isHighQuality(v) && !isRobotic(v));
  if (anySpanishHQ) return anySpanishHQ;

  // 6. Cualquier voz en español no robótica
  const anySpanish = preferredSpanishVoices.find(v => !isRobotic(v));
  if (anySpanish) return anySpanish;

  // 7. Primera voz garantizada en español (NUNCA una voz en inglés)
  return spanishVoices[0] || null;
}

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

export function speakText(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    onEnd?: () => void;
    onStart?: () => void;
  }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const safeText = normalizeSpeechTextForTTS(text);

  // Cancel prior speech to avoid queue pileup
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(safeText);
  const voice = getBestSpanishVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = 'es-419';
  } else {
    // Si no hay voz mapeada explícitamente, forzar español neutro latinoamericano
    utterance.lang = 'es-419';
  }

  // Ritmo ligeramente más natural para evitar una cadencia robótica.
  utterance.rate = options?.rate ?? 0.90;
  // Tono cálido y suave.
  utterance.pitch = options?.pitch ?? 1.04;

  if (options?.onStart) {
    utterance.onstart = options.onStart;
  }

  utterance.onend = () => {
    if (options?.onEnd) options.onEnd();
  };

  utterance.onerror = () => {
    if (options?.onEnd) options.onEnd();
  };

  window.speechSynthesis.speak(utterance);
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

// Reproduce una sílaba individual en riguroso ESPAÑOL NEUTRO LATINOAMERICANO
export function speakSyllable(
  syllable: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
    onStart?: () => void;
  }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  // Fonetización segura que impide la lectura de elementos químicos como Sodio, Calcio, etc.
  const cleanSyllable = syllable.includes(' ')
    ? syllable
    : fonetizarSilabaParaVoz(syllable === 'chi' ? 'chi' : syllable);
  const utterance = new SpeechSynthesisUtterance(cleanSyllable);
  const voice = getBestSpanishVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = 'es-419';
  } else {
    // Forzar español neutro latinoamericano para evitar pronunciación anglosajona
    utterance.lang = 'es-419';
  }

  // Ritmo pausado y claro para acentuar el golpe de la sílaba en español
  utterance.rate = options?.rate ?? 0.84;
  utterance.pitch = 1.04;

  if (options?.onStart) {
    utterance.onstart = options.onStart;
  }

  utterance.onend = () => {
    if (options?.onEnd) options.onEnd();
  };

  utterance.onerror = () => {
    if (options?.onEnd) options.onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakWordSlow(
  palabra: Palabra,
  onEnd?: () => void,
  options?: { includeFullWordAfter?: boolean }
) {
  const rate = palabra.id === 'copihue' ? 0.7 : 0.88;
  const includeFullWordAfter = options?.includeFullWordAfter ?? true;

  // Pronunciar cada sílaba por separado para mantener el idioma español.
  const reproducirSilaba = (indice: number) => {
    if (indice >= palabra.silabas.length) {
      setTimeout(() => {
        if (includeFullWordAfter) {
          speakText(palabra.textoPronunciacion, { rate, pitch: 1.02, onEnd });
        } else {
          onEnd?.();
        }
      }, 350);
      return;
    }

    speakSyllable(palabra.silabasVoz?.[indice] || palabra.silabas[indice], {
      rate: palabra.id === 'copihue' ? 0.7 : 0.84,
      onEnd: () => {
        setTimeout(() => reproducirSilaba(indice + 1), 180);
      }
    });
  };

  reproducirSilaba(0);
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
