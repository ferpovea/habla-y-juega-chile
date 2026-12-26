import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Sparkles, Star, RefreshCw, Check, AlertCircle, BookOpen, Dices } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DICCIONARIO_CHILE, FRASES_CHILENAS_MOTIVACION, obtenerOracionPalabra } from '../data/diccionario';
import { Palabra } from '../types';
import {
  soundEffects,
  speakText,
  speakSyllable
} from '../utils/audio';
import { useReconocimiento, MENSAJES_ERROR } from '../hooks/useReconocimiento';
import { reconocedor } from '../utils/voz/plataforma';
import { PermisoAdulto } from './PermisoAdulto';
import { guardarDecision, leerDecision, type DecisionMicrofono } from '../utils/permisoMicrofono';
import { evaluarPalabra } from '../utils/evaluarPalabra';

interface TocaYRepiteProps {
  onAddStar: () => void;
}

export const TocaYRepiteModule: React.FC<TocaYRepiteProps> = ({ onAddStar }) => {
  const [palabraIndex, setPalabraIndex] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hasMicSupport, setHasMicSupport] = useState(true);
  const [micErrorMessage, setMicErrorMessage] = useState<string | null>(null);
  const [silabaActiva, setSilabaActiva] = useState<string | null>(null);
  const [oracionActiva, setOracionActiva] = useState(false);

  const { escuchando: isListening, escuchar, cancelar } = useReconocimiento();
  const handleTocarSilaba = (silaba: string) => {
    soundEffects.playPop();
    cancelar();
    speakSyllable(silaba, {
      onSettled: () => setSilabaActiva(prev => (prev === silaba ? null : prev))
    });
    setSilabaActiva(silaba);
  };

  const intentos = useRef(0);
  const [decision, setDecision] = useState<DecisionMicrofono>(leerDecision);
  const [pidiendoPermiso, setPidiendoPermiso] = useState(false);

  const decidir = (valor: 'permitido' | 'sin_microfono') => {
    cancelar();
    guardarDecision(valor);
    setDecision(valor);
    setPidiendoPermiso(false);
  };

  // Palabras seleccionadas para practicar pronunciación
  const palabraActual: Palabra = DICCIONARIO_CHILE[palabraIndex];

  useEffect(() => {
    let vigente = true;
    reconocedor.disponible().then(hay => {
      if (vigente) setHasMicSupport(hay);
    });
    return () => {
      vigente = false;
    };
  }, []);

  const handleEscucharPalabra = () => {
    soundEffects.playPop();
    cancelar();
    speakText(`¡Repite conmigo! ${palabraActual.textoPronunciacion}`);
  };

  const handleEscucharOracion = () => {
    soundEffects.playPop();
    cancelar();
    const oracion = palabraActual.oracion || obtenerOracionPalabra(palabraActual);
    speakText(oracion, {
      rate: 0.86,
      onSettled: () => setOracionActiva(false)
    });
    setOracionActiva(true);
  };

  const handleSiguientePalabra = () => {
    soundEffects.playPop();
    cancelar();
    intentos.current = 0;
    setTranscript('');
    setFeedback(null);
    setIsCorrect(null);
    setMicErrorMessage(null);
    // Seleccionar palabra al azar del diccionario completo
    let siguiente = palabraIndex;
    if (DICCIONARIO_CHILE.length > 1) {
      while (siguiente === palabraIndex) {
        siguiente = Math.floor(Math.random() * DICCIONARIO_CHILE.length);
      }
    }
    setPalabraIndex(siguiente);
    speakText(`Ahora digamos: ${DICCIONARIO_CHILE[siguiente].textoPronunciacion}`);
  };

  const celebrar = () => {
    onAddStar();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const responder = (alternativas: string[]) => {
    const { resultado, reconocida } = evaluarPalabra(alternativas, palabraActual.palabra);
    setIsCorrect(resultado === 'correcta');
    // Lo reconocido nunca se lee en voz alta y solo se muestra si es correcto
    setTranscript(resultado === 'correcta' ? reconocida : '');

    if (resultado === 'correcta') {
      intentos.current = 0;
      soundEffects.playSuccess();
      celebrar();
      const motivacion = FRASES_CHILENAS_MOTIVACION[Math.floor(Math.random() * FRASES_CHILENAS_MOTIVACION.length)];
      setFeedback(motivacion);
      speakText(motivacion);
      return;
    }

    soundEffects.playGentleEncouragement();
    if (resultado !== 'no_escuchada') intentos.current++;

    // Al segundo intento hay una estrella por practicar, distinta a la de acierto
    if (intentos.current === 2) {
      celebrar();
      const mensaje = '¡Qué bueno que practicaste! Ganaste una estrella.';
      setFeedback(mensaje);
      speakText(mensaje);
      return;
    }

    const mensaje = resultado === 'no_escuchada'
      ? MENSAJES_ERROR.silencio
      : '¡Casi, casi! Escucha de nuevo y probemos juntos.';
    setFeedback(mensaje);
    speakText(`${mensaje} ${palabraActual.textoPronunciacion}`);
  };

  const startListening = async () => {
    soundEffects.playPop();
    // Antes de la autorización de un adulto no se pide el permiso al sistema
    if (decision !== 'permitido') {
      setPidiendoPermiso(true);
      return;
    }
    setTranscript('');
    setFeedback(null);
    setIsCorrect(null);
    setMicErrorMessage(null);

    const escucha = await escuchar();
    if (!escucha) return; // se cambió de palabra o de sección
    if (escucha.alternativas) responder(escucha.alternativas);
    else if (escucha.error && escucha.error !== 'cancelado') setMicErrorMessage(MENSAJES_ERROR[escucha.error]);
  };

  const handleValidacionManual = () => {
    cancelar();
    soundEffects.playSuccess();
    setIsCorrect(true);
    setTranscript(palabraActual.palabra);
    onAddStar();
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.6 }
    });
    const frase = '¡Seco! ¡Te escuché súper clarito!';
    setFeedback(frase);
    speakText(frase);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2 space-y-6">
      <div className="bg-[#FF6B6B] rounded-[40px] border-4 border-[#E65B5B] shadow-[0_12px_0_0_#E65B5B] p-6 sm:p-10 flex flex-col items-center text-center text-white relative overflow-hidden">
        {/* Top Bento Header */}
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-white/90 text-[#FF6B6B] px-4 py-1.5 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 shadow-sm">
            <Mic className="w-4 h-4 text-[#FF6B6B]" />
            <span>Toca el micrófono y repite la palabra</span>
          </span>
        </div>

        {/* Current Word Preview in Bento Dashed Container */}
        <div className="my-3 flex flex-col items-center w-full max-w-md bg-white/90 text-[#1A535C] rounded-[36px] p-6 border-4 border-dashed border-[#E65B5B] shadow-sm">
          <button
            onClick={handleEscucharPalabra}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-[#FFF9E6] border-3 border-[#FFE66D] flex items-center justify-center shadow-inner active:scale-95 transition-all cursor-pointer hover:bg-[#FFE66D]/50"
            title="¡Toca para escuchar de nuevo!"
          >
            {(() => {
              const isImage = /^\/?assets\/|^\//.test(palabraActual.apoyoVisual) || /^data:|^https?:/.test(palabraActual.apoyoVisual);
              return isImage ? (
                <img src={palabraActual.apoyoVisual} alt="" className="w-full h-full object-cover object-center" draggable={false} />
              ) : (
                <span className="text-6xl sm:text-7xl filter drop-shadow-md">{palabraActual.apoyoVisual}</span>
              );
            })()}
          </button>

          <h3 className="text-4xl sm:text-5xl font-black text-[#1A535C] mt-3 tracking-tight uppercase">
            {palabraActual.palabra}
          </h3>

          <div className="flex flex-col items-center my-2">
            <span className="text-[11px] font-black uppercase text-[#1A535C]/70 tracking-wider mb-1 flex items-center gap-1">
              <span>🔊 Toca cada sílaba:</span>
            </span>
            <div className="flex items-center justify-center gap-2">
              {palabraActual.silabas.map((s, idx) => {
                const isActive = silabaActiva === s;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTocarSilaba(s)}
                    className={`px-4 py-1.5 font-black text-xl rounded-2xl border-2 transition-all cursor-pointer select-none active:scale-95 ${
                      isActive
                        ? 'bg-[#1A535C] text-white border-[#1A535C] scale-110 shadow-none ring-4 ring-[#FFE66D]'
                        : 'bg-[#FFE66D] text-[#1A535C] border-[#F1C40F] shadow-[0_3px_0_0_#F1C40F] hover:scale-105 active:translate-y-0.5 active:shadow-none'
                    }`}
                    title={`Toca para escuchar "${s}"`}
                    aria-label={`Escuchar sílaba ${s}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 my-1">
            <button
              onClick={handleEscucharPalabra}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A535C] text-white font-black text-xs uppercase tracking-wider hover:bg-[#154249] transition-colors shadow-sm cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#4ECDC4]" />
              <span>Escuchar palabra</span>
            </button>

            <button
              onClick={handleEscucharOracion}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer ${
                oracionActiva
                  ? 'bg-[#1A535C] text-white ring-2 ring-[#FFE66D]'
                  : 'bg-[#FFE66D] hover:bg-[#fed330] text-[#1A535C]'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#1A535C]" />
              <span>Escuchar oración</span>
            </button>
          </div>

          <p className="text-xs sm:text-sm font-bold text-[#1A535C]/80 mt-1 italic max-w-xs text-center">
            "{palabraActual.oracion || obtenerOracionPalabra(palabraActual)}"
          </p>
        </div>

        {/* ======================================================== */}
        {/* GIANT BENTO MICROPHONE BUTTON                             */}
        {/* ======================================================== */}
        <div className="my-6 relative flex flex-col items-center">
          {/* Animated rings when recording */}
          {isListening && (
            <>
              <div className="absolute inset-0 rounded-[44px] bg-white opacity-40 animate-ping -z-10 scale-125" />
              <div className="absolute inset-0 rounded-[44px] bg-[#FFE66D] opacity-30 animate-pulse -z-10 scale-150" />
            </>
          )}

          <button
            onClick={startListening}
            disabled={isListening || !hasMicSupport}
            aria-label="Botón gigante para hablar al micrófono"
            className={`w-36 h-36 sm:w-44 sm:h-44 rounded-[40px] flex flex-col items-center justify-center transition-all border-4 select-none cursor-pointer ${
              isListening
                ? 'bg-[#FFE66D] text-[#1A535C] border-white shadow-[0_10px_0_0_#F1C40F] ring-8 ring-white/50 animate-pulse'
                : 'bg-white text-[#FF6B6B] border-white shadow-[0_12px_0_0_#d63031] hover:scale-105 active:translate-y-2 active:shadow-none'
            }`}
          >
            {isListening ? (
              <>
                <Mic className="w-16 h-16 sm:w-20 sm:h-20 animate-bounce text-[#1A535C]" />
                <span className="text-xs sm:text-sm font-black uppercase mt-1 tracking-wider text-[#1A535C]">¡Te escucho!</span>
              </>
            ) : (
              <>
                <Mic className="w-16 h-16 sm:w-20 sm:h-20 text-[#FF6B6B]" />
                <span className="text-xs sm:text-sm font-black uppercase mt-1 tracking-wider text-[#FF6B6B]">Toca y Habla</span>
              </>
            )}
          </button>

          <span className="text-sm font-black uppercase text-white/90 mt-4 tracking-wide">
            {isListening
              ? '🎤 ¡Habla clarito ahora!'
              : 'Presiona el micrófono gigante y di la palabra'}
          </span>
        </div>

        {(!hasMicSupport || decision === 'sin_microfono') && (
          <p className="text-sm font-black text-white mb-2">
            {hasMicSupport ? 'Jugando sin micrófono: di la palabra y toca el botón amarillo.' : MENSAJES_ERROR.no_disponible}
          </p>
        )}
        {decision !== null && (
          <button
            type="button"
            onClick={() => {
              cancelar();
              setPidiendoPermiso(true);
            }}
            className="min-h-12 px-4 text-xs font-black underline text-white"
          >
            Adultos: cambiar el permiso del micrófono
          </button>
        )}
        {pidiendoPermiso && (
          <PermisoAdulto onPermitir={() => decidir('permitido')} onSinMicrofono={() => decidir('sin_microfono')} />
        )}

        {/* Results & Speech Feedback */}
        {transcript && (
          <div className="bg-white text-[#1A535C] border-2 border-white rounded-2xl px-6 py-3 my-2 max-w-md w-full shadow-sm">
            <span className="text-xs font-black uppercase text-gray-500">Lo que escuché:</span>
            <p className="text-2xl font-black mt-0.5">"{transcript}"</p>
          </div>
        )}

        {feedback && (
          <div
            className={`p-4 rounded-2xl border-2 my-2 max-w-md w-full flex items-center justify-center gap-2 font-black ${
              isCorrect
                ? 'bg-[#FFE66D] border-[#F1C40F] text-[#1A535C] text-lg shadow-md animate-bounce'
                : 'bg-white/90 border-white text-[#1A535C] text-base shadow-sm'
            }`}
          >
            {isCorrect ? <Check className="w-6 h-6 text-[#1A535C]" /> : <Sparkles className="w-5 h-5 text-[#FF6B6B]" />}
            <span>{feedback}</span>
          </div>
        )}

        {micErrorMessage && (
          <div className="bg-white/90 text-[#FF6B6B] p-3.5 rounded-2xl text-xs sm:text-sm font-black max-w-md my-2 flex items-center gap-2 border border-white">
            <AlertCircle className="w-5 h-5 text-[#FF6B6B] shrink-0" />
            <span>{micErrorMessage}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={handleValidacionManual}
            className="px-6 py-3.5 rounded-2xl bg-[#FFE66D] text-[#1A535C] font-black text-sm uppercase shadow-[0_4px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all"
            title="Si ya lo repetiste con tu voz, ¡toca aquí para ganar tu estrella!"
          >
            <Star className="w-5 h-5 fill-[#1A535C]" />
            <span>¡Lo dije con mi voz! ⭐</span>
          </button>

          <button
            onClick={handleSiguientePalabra}
            className="px-6 py-3.5 rounded-2xl bg-[#1A535C] hover:bg-[#154249] text-white font-black text-sm uppercase shadow-[0_4px_0_0_#0e383e] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all cursor-pointer"
            title="Elegir otra palabra al azar de las 200+"
          >
            <Dices className="w-5 h-5 text-[#FFE66D]" />
            <span>Otra palabra al azar 🎲</span>
          </button>
        </div>
      </div>
    </div>
  );
};
