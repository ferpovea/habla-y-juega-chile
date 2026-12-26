import React, { useState } from 'react';
import { useProgresoContext } from '../hooks/useProgreso';
import { ApoyoVisual } from './ApoyoVisual';
import { frase } from '../data/frases';
import { Volume2, Star, CheckCircle, ArrowRight, Play, Sparkles, BookOpen, Dices } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRAXIAS_FONOAUDIOLOGICAS, PARES_R, DICCIONARIO_CHILE, obtenerOracionPalabra } from '../data/diccionario';
import { ordenarRSuave } from '../data/ordenR';
import { Praxia, EtapaRetoR, Palabra } from '../types';
import { soundEffects, speakText, speakWordSlow, speakSyllable, silabaDe, speakSequence } from '../utils/audio';
import { useTemporizadores } from '../hooks/useTemporizadores';

export const RetoRModule: React.FC = () => {
  const { registrar, logrados } = useProgresoContext();
  const [etapaActual, setEtapaActual] = useState<EtapaRetoR>('praxias');
  const [praxiaIndex, setPraxiaIndex] = useState(0);
  const praxiasCompletadas = logrados('praxias');
  const [silabaActiva, setSilabaActiva] = useState<string | null>(null);
  const [oracionActiva, setOracionActiva] = useState(false);
  const despues = useTemporizadores();

  const handleTocarSilaba = (palabra: Palabra, indice: number) => {
    const silaba = palabra.silabas[indice];
    const voz = silabaDe(palabra, indice);
    soundEffects.playPop();
    speakSyllable(voz.texto, {
      rSuave: voz.rSuave,
      onSettled: () => setSilabaActiva(prev => (prev === silaba ? null : prev))
    });
    setSilabaActiva(silaba);
  };

  const handleEscucharOracion = (palabra: Palabra) => {
    soundEffects.playPop();
    const oracion = palabra.oracion || obtenerOracionPalabra(palabra);
    speakText(oracion, {
      rate: 0.86,
      onSettled: () => setOracionActiva(false)
    });
    setOracionActiva(true);
  };

  // R Suave words
  const palabrasRSuave = React.useMemo(() => {
    return ordenarRSuave(DICCIONARIO_CHILE.filter(p => p.tipoR === 'suave'));
  }, []);
  const [indiceRSuave, setIndiceRSuave] = useState(0);

  // R Fuerte words
  const palabrasRFuerte = React.useMemo(() => {
    return DICCIONARIO_CHILE.filter(p => p.tipoR === 'fuerte');
  }, []);
  const [indiceRFuerte, setIndiceRFuerte] = useState(0);

  // Praxia actual
  const praxiaActual: Praxia = PRAXIAS_FONOAUDIOLOGICAS[praxiaIndex];

  const handleReproducirPraxia = (praxia: Praxia) => {
    soundEffects.playPop();
    // El efecto suena cuando termina la instrucción
    speakText(`${praxia.titulo}. ${praxia.instruccionVoz}`, {
      onEnd: () => {
        if (praxia.tipoAnimacion === 'caballito') soundEffects.playHorseCloc();
        else if (praxia.tipoAnimacion === 'motor') soundEffects.playMotorRumble();
      }
    });
  };

  const celebrarYSeguir = (frase: string, seguir: () => void) => {
    speakText(frase, {
      onSettled: (motivo) => {
        if (motivo !== 'cancelado') despues(seguir, 500);
      }
    });
  };

  const handleCompletarPraxia = (praxia: Praxia) => {
    soundEffects.playSuccess();
    registrar('praxias', praxia.id);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
    // Cambiar automáticamente al siguiente ejercicio al terminar de celebrar
    celebrarYSeguir('¡Súper bien! ¡Qué lengüita más ágil y fuerte!', () => {
      const siguiente = (praxiaIndex + 1) % PRAXIAS_FONOAUDIOLOGICAS.length;
      setPraxiaIndex(siguiente);
      const siguientePraxia = PRAXIAS_FONOAUDIOLOGICAS[siguiente];
      speakText(`Siguiente ejercicio: ${siguientePraxia.titulo}`);
    });
  };

  const handleCompletarRSuave = (palabra: Palabra) => {
    soundEffects.playSuccess();
    const hayEstrella = registrar('r', palabra.id);
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.6 } });
    celebrarYSeguir(frase(hayEstrella ? 'practicar' : 'repasar'), () => {
      const siguiente = (indiceRSuave + 1) % palabrasRSuave.length;
      setIndiceRSuave(siguiente);
      speakText(palabrasRSuave[siguiente].textoPronunciacion);
    });
  };

  const handleCompletarRFuerte = (palabra: Palabra) => {
    soundEffects.playSuccess();
    const hayEstrella = registrar('r', palabra.id);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    celebrarYSeguir(frase(hayEstrella ? 'practicar' : 'repasar'), () => {
      const siguiente = (indiceRFuerte + 1) % palabrasRFuerte.length;
      setIndiceRFuerte(siguiente);
      speakText(palabrasRFuerte[siguiente].textoPronunciacion);
    });
  };

  const palabraSuaveActual = palabrasRSuave[indiceRSuave];
  const palabraFuerteActual = palabrasRFuerte[indiceRFuerte];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2 space-y-6">
      {/* Selector de Etapas del Reto de la R - Bento Grid Style */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <button
          onClick={() => {
            soundEffects.playPop();
            setEtapaActual('praxias');
            speakText('Etapa 1: Ejercicios divertidos de lengua y labios');
          }}
          className={`p-3 sm:p-4 rounded-[28px] border-4 flex flex-col items-center justify-center text-center transition-all ${
            etapaActual === 'praxias'
              ? 'bg-[#4ECDC4] text-white border-[#45B7AF] shadow-[0_8px_0_0_#45B7AF] translate-y-[-2px]'
              : 'bg-white text-[#1A535C] border-[#F0F0F0] shadow-[0_4px_0_0_#E0E0E0] hover:bg-[#FFF9E6]'
          } active:translate-y-1 active:shadow-none`}
        >
          <span className="text-3xl sm:text-4xl">🐰</span>
          <span className="font-black text-xs sm:text-sm mt-1 uppercase tracking-wide">Etapa 1</span>
          <span className="text-xs font-bold opacity-90 hidden xs:inline">Praxias de Lengua</span>
        </button>

        <button
          onClick={() => {
            soundEffects.playPop();
            setEtapaActual('r_suave');
            speakText('Etapa 2: Practicar la R Suave con una sola vibración');
          }}
          className={`p-3 sm:p-4 rounded-[28px] border-4 flex flex-col items-center justify-center text-center transition-all ${
            etapaActual === 'r_suave'
              ? 'bg-[#FFE66D] text-[#1A535C] border-[#F1C40F] shadow-[0_8px_0_0_#F1C40F] translate-y-[-2px]'
              : 'bg-white text-[#1A535C] border-[#F0F0F0] shadow-[0_4px_0_0_#E0E0E0] hover:bg-[#FFF9E6]'
          } active:translate-y-1 active:shadow-none`}
        >
          <span className="text-3xl sm:text-4xl">🍐</span>
          <span className="font-black text-xs sm:text-sm mt-1 uppercase tracking-wide">Etapa 2</span>
          <span className="text-xs font-bold opacity-90 hidden xs:inline">R Suave (1 golpe)</span>
        </button>

        <button
          onClick={() => {
            soundEffects.playPop();
            setEtapaActual('r_fuerte');
            speakText('Etapa 3: ¡Hagamos rugir el motor con la R Fuerte!');
          }}
          className={`p-3 sm:p-4 rounded-[28px] border-4 flex flex-col items-center justify-center text-center transition-all ${
            etapaActual === 'r_fuerte'
              ? 'bg-[#FF6B6B] text-white border-[#E65B5B] shadow-[0_8px_0_0_#E65B5B] translate-y-[-2px]'
              : 'bg-white text-[#1A535C] border-[#F0F0F0] shadow-[0_4px_0_0_#E0E0E0] hover:bg-[#FFF9E6]'
          } active:translate-y-1 active:shadow-none`}
        >
          <span className="text-3xl sm:text-4xl">🏎️</span>
          <span className="font-black text-xs sm:text-sm mt-1 uppercase tracking-wide">Etapa 3</span>
          <span className="text-xs font-bold opacity-90 hidden xs:inline">R Fuerte (RRRR)</span>
        </button>
      </div>

      {/* ========================================================== */}
      {/* ETAPA 1: PRAXIAS LINGUALES Y LABIALES                      */}
      {/* ========================================================== */}
      {etapaActual === 'praxias' && (
        <div className="bg-[#4ECDC4] rounded-[40px] p-6 sm:p-10 shadow-[0_12px_0_0_#45B7AF] border-4 border-[#45B7AF] flex flex-col items-center text-center relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-white/90 text-[#1A535C] px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider shadow-sm">
              Juego de movimiento {praxiaIndex + 1} de {PRAXIAS_FONOAUDIOLOGICAS.length}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-1">
            {praxiaActual.titulo}
          </h3>
          <p className="text-base sm:text-lg font-bold text-white/90 mb-4">
            {praxiaActual.subtitulo}
          </p>

          {/* Bento Animated Mouth Box */}
          <div className="bg-white/90 rounded-[36px] p-6 border-4 border-dashed border-[#45B7AF] flex flex-col items-center justify-center my-2 shadow-sm">
            <span className="text-6xl sm:text-7xl animate-bounce filter drop-shadow-md">
              {praxiaActual.icono}
            </span>

            {/* Visual mouth graphic demonstration */}
            <div className="mt-4 flex flex-col items-center">
              <div className="w-28 h-14 bg-[#FF6B6B] rounded-full border-4 border-[#E65B5B] flex items-center justify-center relative overflow-hidden shadow-inner">
                {/* Teeth upper */}
                <div className="absolute top-0 w-20 h-2.5 bg-white rounded-b-md border-b border-gray-300" />
                {/* Animated Tongue */}
                <div
                  className={`w-12 h-8 bg-[#ff8787] rounded-t-full border-2 border-[#e03131] transition-all duration-300 ${
                    praxiaActual.tipoAnimacion === 'conejito' ? '-translate-y-2 animate-pulse' :
                    praxiaActual.tipoAnimacion === 'caballito' ? 'translate-y-1 animate-bounce' :
                    praxiaActual.tipoAnimacion === 'motor' ? 'scale-x-125 animate-ping' :
                    praxiaActual.tipoAnimacion === 'bailarina' ? 'animate-[spin_1.5s_ease-in-out_infinite]' :
                    '-translate-y-1'
                  }`}
                />
              </div>
              <span className="text-sm font-black text-[#1A535C] mt-2 uppercase tracking-wide">
                {praxiaActual.sonidoOnomatopeya}
              </span>
            </div>
          </div>

          {/* Bento Instructions box */}
          <div className="bg-white/80 rounded-2xl p-4 my-3 max-w-lg border-2 border-white">
            <p className="text-base sm:text-lg text-[#1A535C] font-black leading-relaxed">
              "{praxiaActual.instruccion}"
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-2">
            <button
              onClick={() => handleReproducirPraxia(praxiaActual)}
              className="bg-[#1A535C] hover:bg-[#154249] text-white font-black text-base sm:text-lg px-6 py-3.5 rounded-2xl shadow-[0_4px_0_0_#0e383e] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all uppercase"
            >
              <Volume2 className="w-6 h-6 text-[#4ECDC4]" />
              <span>Escuchar voz</span>
            </button>

            {praxiaActual.tipoAnimacion === 'caballito' && (
              <button
                onClick={() => soundEffects.playHorseCloc()}
                className="bg-[#FFE66D] text-[#1A535C] font-black text-base px-5 py-3.5 rounded-2xl shadow-[0_4px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase"
              >
                <span>¡Cloc cloc!</span>
              </button>
            )}

            {praxiaActual.tipoAnimacion === 'motor' && (
              <button
                onClick={() => soundEffects.playMotorRumble()}
                className="bg-[#FF6B6B] text-white font-black text-base px-5 py-3.5 rounded-2xl shadow-[0_4px_0_0_#E65B5B] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase"
              >
                <span>¡Brrrrrr!</span>
              </button>
            )}

            <button
              onClick={() => handleCompletarPraxia(praxiaActual)}
              className="bg-[#FFE66D] text-[#1A535C] font-black text-base sm:text-lg px-6 py-3.5 rounded-2xl shadow-[0_4px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all uppercase"
            >
              <Star className="w-6 h-6 fill-[#1A535C]" />
              <span>{praxiasCompletadas.has(praxiaActual.id) ? '¡Completado! ⭐' : '¡Lo hice!'}</span>
            </button>
          </div>

          {/* Praxias Navigation */}
          <div className="w-full flex items-center justify-between gap-4 mt-6 pt-4 border-t-2 border-white/30">
            <button
              onClick={() => {
                soundEffects.playPop();
                setPraxiaIndex((praxiaIndex - 1 + PRAXIAS_FONOAUDIOLOGICAS.length) % PRAXIAS_FONOAUDIOLOGICAS.length);
              }}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#1A535C] font-black text-xs uppercase shadow-sm active:scale-95"
            >
              Anterior
            </button>
            <div className="flex gap-1.5">
              {PRAXIAS_FONOAUDIOLOGICAS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    soundEffects.playPop();
                    setPraxiaIndex(idx);
                  }}
                  aria-label={`Ejercicio ${idx + 1}`}
                  aria-current={idx === praxiaIndex ? 'step' : undefined}
                  className="flex items-center justify-center rounded-full"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full ${idx === praxiaIndex ? 'bg-[#1A535C] scale-125' : 'bg-white/60'}`}
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                soundEffects.playPop();
                setPraxiaIndex((praxiaIndex + 1) % PRAXIAS_FONOAUDIOLOGICAS.length);
              }}
              className="px-4 py-2.5 rounded-2xl bg-[#1A535C] text-white font-black text-xs uppercase shadow-sm active:scale-95"
            >
              Siguiente ejercicio
            </button>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* ETAPA 2: R SUAVE (VIBRACIÓN SIMPLE)                        */}
      {/* ========================================================== */}
      {etapaActual === 'r_suave' && (
        <div className="bg-[#FFE66D] rounded-[40px] p-6 sm:p-10 shadow-[0_12px_0_0_#F1C40F] border-4 border-[#F1C40F] flex flex-col items-center text-center relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-white/90 text-[#1A535C] px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider shadow-sm">
              R Suave • 1 sola vibración rápida
            </span>
          </div>

          <div className="bg-white/80 border-2 border-white rounded-2xl p-4 max-w-lg mb-4 text-xs sm:text-sm text-[#1A535C] font-bold">
            💡 <strong>Consejo:</strong> La punta de la lengua toca una sola vez el paladar, suave como una cosquilla: <em>"Pe-ra"</em>, <em>"Ca-ra-col"</em>.
          </div>

          {palabraSuaveActual && (
            <div className="flex flex-col items-center w-full">
              <button
                onClick={() => {
                  soundEffects.playPop();
                  speakText(palabraSuaveActual.textoPronunciacion);
                }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-[36px] bg-white border-4 border-dashed border-[#F1C40F] flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all my-2"
              >
                <ApoyoVisual apoyo={palabraSuaveActual.apoyoVisual} className="text-7xl sm:text-8xl filter drop-shadow-md" />
              </button>

              <h3 className="text-5xl sm:text-6xl font-black text-[#1A535C] mt-2 uppercase tracking-tight">
                {palabraSuaveActual.palabra}
              </h3>

              <div className="flex flex-col items-center my-3">
                <span className="text-[11px] font-black uppercase text-[#1A535C] tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span>🔊 Toca cada sílaba:</span>
                </span>
                <div className="flex items-center justify-center gap-2.5">
                  {palabraSuaveActual.silabas.map((s, idx) => {
                    const isActive = silabaActiva === s;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleTocarSilaba(palabraSuaveActual, idx)}
                        className={`px-5 py-2 rounded-2xl font-black text-2xl sm:text-3xl border-3 transition-all cursor-pointer select-none active:scale-95 ${
                          isActive
                            ? 'bg-[#1A535C] text-white border-[#1A535C] shadow-none translate-y-1 scale-110 ring-4 ring-[#FFE66D]'
                            : 'bg-white text-[#1A535C] border-[#F1C40F] shadow-[0_4px_0_0_#F1C40F] hover:scale-105 active:translate-y-1 active:shadow-none'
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

              {/* Oración asociada */}
              <div
                className={`my-2 p-3 rounded-2xl border-2 transition-all max-w-md w-full text-center ${
                  oracionActiva
                    ? 'bg-[#FFE66D] border-[#1A535C] shadow-md ring-4 ring-[#1A535C]/20 scale-[1.02]'
                    : 'bg-white/80 border-[#F1C40F]'
                }`}
              >
                <p className="text-sm sm:text-base font-black text-[#1A535C]">
                  "{palabraSuaveActual.oracion || obtenerOracionPalabra(palabraSuaveActual)}"
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-3">
                <button
                  onClick={() => {
                    soundEffects.playPop();
                    speakText(palabraSuaveActual.textoPronunciacion);
                  }}
                  className="bg-[#FF6B6B] hover:bg-[#fa5252] text-white px-6 py-3.5 rounded-2xl font-black text-base sm:text-lg shadow-[0_6px_0_0_#E65B5B] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                >
                  <Volume2 className="w-6 h-6" />
                  <span>Escuchar</span>
                </button>

                <button
                  onClick={() => {
                    soundEffects.playPop();
                    speakWordSlow(palabraSuaveActual);
                  }}
                  className="bg-[#4ECDC4] hover:bg-[#38b2a9] text-white px-5 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#45B7AF] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                >
                  <span>Por sílabas</span>
                </button>

                <button
                  onClick={() => handleEscucharOracion(palabraSuaveActual)}
                  className={`px-5 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#d4ac0d] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer ${
                    oracionActiva
                      ? 'bg-[#1A535C] text-white ring-4 ring-[#FFE66D] translate-y-1 shadow-none'
                      : 'bg-[#FFE66D] hover:bg-[#fed330] text-[#1A535C]'
                  }`}
                  title="Escuchar oración completa"
                >
                  <BookOpen className="w-5 h-5 text-[#1A535C]" />
                  <span>Escuchar oración</span>
                </button>

                <button
                  onClick={() => handleCompletarRSuave(palabraSuaveActual)}
                  className="bg-[#1A535C] hover:bg-[#154249] text-white px-6 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#0e383e] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                  title="Marcar completado y avanzar a la siguiente palabra con R Suave"
                >
                  <Star className="w-5 h-5 fill-[#FFE66D]" />
                  <span>¡Lo intenté! ⭐</span>
                </button>
              </div>

              {/* Selector de palabras R Suave */}
              <div className="w-full flex flex-wrap items-center justify-between gap-3 mt-8 pt-4 border-t-2 border-[#F1C40F]/60">
                <button
                  onClick={() => {
                    soundEffects.playPop();
                    setIndiceRSuave((indiceRSuave - 1 + palabrasRSuave.length) % palabrasRSuave.length);
                  }}
                  className="px-4 py-2 rounded-2xl bg-white text-[#1A535C] font-black text-xs uppercase shadow-sm active:scale-95 cursor-pointer"
                >
                  Anterior
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      soundEffects.playPop();
                      let azar = indiceRSuave;
                      if (palabrasRSuave.length > 1) {
                        while (azar === indiceRSuave) {
                          azar = Math.floor(Math.random() * palabrasRSuave.length);
                        }
                      }
                      setIndiceRSuave(azar);
                      speakText(palabrasRSuave[azar].textoPronunciacion);
                    }}
                    className="px-3.5 py-2 rounded-2xl bg-[#A29BFE] hover:bg-[#8e85fd] text-white font-black text-xs uppercase shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
                    title="Elegir palabra con R Suave al azar"
                  >
                    <Dices className="w-4 h-4 text-white" />
                    <span>Al azar</span>
                  </button>
                  <span className="text-xs font-black uppercase text-[#6B5700]">
                    {indiceRSuave + 1} / {palabrasRSuave.length}
                  </span>
                </div>

                <button
                  onClick={() => {
                    soundEffects.playPop();
                    setIndiceRSuave((indiceRSuave + 1) % palabrasRSuave.length);
                  }}
                  className="px-4 py-2 rounded-2xl bg-[#1A535C] text-white font-black text-xs uppercase shadow-[0_3px_0_0_#0e383e] active:translate-y-0.5 cursor-pointer"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================== */}
      {/* ETAPA 3: R FUERTE (VIBRACIÓN MÚLTIPLE - ROTACISMO)         */}
      {/* ========================================================== */}
      {etapaActual === 'r_fuerte' && (
        <div className="bg-[#FF6B6B] rounded-[40px] p-6 sm:p-10 shadow-[0_12px_0_0_#E65B5B] border-4 border-[#E65B5B] flex flex-col items-center text-center relative overflow-hidden text-white">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-white/90 text-[#C92A2A] px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider shadow-sm">
              R Fuerte • Un juego para escuchar y probar
            </span>
          </div>

          {/* Juego del motor: el sonido lo pone la app, sin pedirle nada al niño */}
          <div className="w-full max-w-lg bg-white/20 border-2 border-white/40 rounded-3xl p-4 my-2 flex items-center justify-between gap-3 shadow-inner">
            <div className="text-left">
              <span className="text-xs font-black uppercase tracking-wider text-white/90">Juego del Motor</span>
              <p className="text-base font-black text-white">¡Haz el ruido del motor como te salga!</p>
            </div>
            <button
              onClick={() => soundEffects.playMotorRumble()}
              className="px-5 py-3 bg-[#FFE66D] hover:bg-[#fed049] text-[#1A535C] font-black text-sm rounded-2xl shadow-[0_4px_0_0_#F1C40F] active:translate-y-1 flex items-center gap-1.5 uppercase"
            >
              <span>🏎️ Motor</span>
            </button>
          </div>

          {/* Pares para escuchar: no hay que repetirlos */}
          <div className="w-full max-w-lg bg-white/90 rounded-3xl p-3 my-2 text-[#1A535C]">
            <p className="text-sm font-black mb-2">👂 Escucha: ¿suenan igual?</p>
            <div className="grid grid-cols-2 gap-2">
              {PARES_R.map(([suave, fuerte]) => (
                <button
                  key={suave}
                  type="button"
                  onClick={() => {
                    soundEffects.playPop();
                    speakSequence([
                      { texto: suave, rate: 0.8, pausaDespues: 700 },
                      { texto: fuerte, rate: 0.8 }
                    ]);
                  }}
                  className="rounded-2xl bg-[#FFF9E6] border-2 border-[#F1C40F] px-2 py-2 font-black text-base cursor-pointer active:scale-95"
                >
                  {suave} · {fuerte}
                </button>
              ))}
            </div>
          </div>

          {palabraFuerteActual && (
            <div className="flex flex-col items-center mt-2 w-full">
              <button
                onClick={() => {
                  soundEffects.playPop();
                  speakText(palabraFuerteActual.textoPronunciacion);
                }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-[36px] bg-white border-4 border-dashed border-[#E65B5B] flex items-center justify-center text-7xl sm:text-8xl shadow-sm hover:scale-105 active:scale-95 transition-all my-2"
              >
                <ApoyoVisual apoyo={palabraFuerteActual.apoyoVisual} className="filter drop-shadow-md" />
              </button>

              <h3 className="text-5xl sm:text-6xl font-black text-white mt-1 uppercase tracking-tight">
                {palabraFuerteActual.palabra}
              </h3>

              <div className="flex flex-col items-center my-3">
                <span className="text-[11px] font-black uppercase text-white/90 tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span>🔊 Toca cada sílaba:</span>
                </span>
                <div className="flex items-center justify-center gap-2.5">
                  {palabraFuerteActual.silabas.map((s, idx) => {
                    const isActive = silabaActiva === s;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleTocarSilaba(palabraFuerteActual, idx)}
                        className={`px-5 py-2 rounded-2xl font-black text-2xl sm:text-3xl border-3 transition-all cursor-pointer select-none active:scale-95 ${
                          isActive
                            ? 'bg-[#1A535C] text-white border-white shadow-none translate-y-1 scale-110 ring-4 ring-[#FFE66D]'
                            : 'bg-white text-[#C92A2A] border-white shadow-[0_4px_0_0_#c0392b] hover:scale-105 active:translate-y-1 active:shadow-none'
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

              {/* Oración asociada */}
              <div
                className={`my-2 p-3 rounded-2xl border-2 transition-all max-w-md w-full text-center ${
                  oracionActiva
                    ? 'bg-[#FFE66D] text-[#1A535C] border-white shadow-md ring-4 ring-white/40 scale-[1.02]'
                    : 'bg-white/20 text-white border-white/40 backdrop-blur-xs'
                }`}
              >
                <p className="text-sm sm:text-base font-black">
                  "{palabraFuerteActual.oracion || obtenerOracionPalabra(palabraFuerteActual)}"
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-3">
                <button
                  onClick={() => {
                    soundEffects.playPop();
                    speakText(palabraFuerteActual.textoPronunciacion);
                  }}
                  className="bg-[#1A535C] hover:bg-[#154249] text-white px-6 py-3.5 rounded-2xl font-black text-base sm:text-lg shadow-[0_6px_0_0_#0e383e] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                >
                  <Volume2 className="w-6 h-6 text-[#4ECDC4]" />
                  <span>Escuchar</span>
                </button>

                <button
                  onClick={() => {
                    soundEffects.playPop();
                    speakWordSlow(palabraFuerteActual);
                  }}
                  className="bg-[#4ECDC4] hover:bg-[#38b2a9] text-white px-5 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#45B7AF] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                >
                  <span>Por sílabas</span>
                </button>

                <button
                  onClick={() => handleEscucharOracion(palabraFuerteActual)}
                  className={`px-5 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#d4ac0d] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer ${
                    oracionActiva
                      ? 'bg-[#FFE66D] text-[#1A535C] ring-4 ring-white translate-y-1 shadow-none'
                      : 'bg-[#FFE66D] hover:bg-[#fed330] text-[#1A535C]'
                  }`}
                  title="Escuchar oración completa"
                >
                  <BookOpen className="w-5 h-5 text-[#1A535C]" />
                  <span>Escuchar oración</span>
                </button>

                <button
                  onClick={() => handleCompletarRFuerte(palabraFuerteActual)}
                  className="bg-[#FFE66D] hover:bg-[#fed330] text-[#1A535C] px-6 py-3.5 rounded-2xl font-black text-base shadow-[0_6px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center gap-2 uppercase cursor-pointer"
                  title="Marcar completado y avanzar a la siguiente palabra con R Fuerte"
                >
                  <Star className="w-5 h-5 fill-[#1A535C]" />
                  <span>¡Lo intenté! ⭐</span>
                </button>
              </div>

              {/* Selector de palabras R Fuerte */}
              <div className="w-full flex flex-wrap items-center justify-between gap-3 mt-8 pt-4 border-t-2 border-white/30">
                <button
                  onClick={() => {
                    soundEffects.playPop();
                    setIndiceRFuerte((indiceRFuerte - 1 + palabrasRFuerte.length) % palabrasRFuerte.length);
                  }}
                  className="px-4 py-2 rounded-2xl bg-white text-[#C92A2A] font-black text-xs uppercase shadow-sm active:scale-95 cursor-pointer"
                >
                  Anterior
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      soundEffects.playPop();
                      let azar = indiceRFuerte;
                      if (palabrasRFuerte.length > 1) {
                        while (azar === indiceRFuerte) {
                          azar = Math.floor(Math.random() * palabrasRFuerte.length);
                        }
                      }
                      setIndiceRFuerte(azar);
                      speakText(palabrasRFuerte[azar].textoPronunciacion);
                    }}
                    className="px-3.5 py-2 rounded-2xl bg-[#FFE66D] hover:bg-[#fed049] text-[#1A535C] font-black text-xs uppercase shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
                    title="Elegir palabra con R Fuerte al azar"
                  >
                    <Dices className="w-4 h-4 text-[#1A535C]" />
                    <span>Al azar</span>
                  </button>
                  <span className="text-xs font-black uppercase text-white/90">
                    {indiceRFuerte + 1} / {palabrasRFuerte.length}
                  </span>
                </div>

                <button
                  onClick={() => {
                    soundEffects.playPop();
                    setIndiceRFuerte((indiceRFuerte + 1) % palabrasRFuerte.length);
                  }}
                  className="px-4 py-2 rounded-2xl bg-[#1A535C] text-white font-black text-xs uppercase shadow-[0_3px_0_0_#0e383e] active:translate-y-0.5 cursor-pointer"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
