import React, { useState, useEffect, useCallback } from 'react';
import { Volume2, Star, Sparkles, RefreshCw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DICCIONARIO_CHILE, FRASES_CHILENAS_MOTIVACION } from '../data/diccionario';
import { Palabra } from '../types';
import { soundEffects, speakText, alTerminarVoz } from '../utils/audio';
import { useTemporizadores } from '../hooks/useTemporizadores';

interface QuizModuleProps {
  onAddStar: () => void;
}

interface Pregunta {
  correcta: Palabra;
  opciones: Palabra[];
}

export const QuizModule: React.FC<QuizModuleProps> = ({ onAddStar }) => {
  const [pregunta, setPregunta] = useState<Pregunta | null>(null);
  const [opcionSeleccionada, setOpcionSeleccionada] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [racha, setRacha] = useState(0);
  const despues = useTemporizadores();

  const generarNuevaPregunta = useCallback(() => {
    setOpcionSeleccionada(null);
    setAcierto(null);

    // Escoger una palabra correcta al azar
    const indiceCorrecto = Math.floor(Math.random() * DICCIONARIO_CHILE.length);
    const correcta = DICCIONARIO_CHILE[indiceCorrecto];

    // Escoger 2 distractores diferentes
    const distractores: Palabra[] = [];
    while (distractores.length < 2) {
      const azar = DICCIONARIO_CHILE[Math.floor(Math.random() * DICCIONARIO_CHILE.length)];
      if (azar.id !== correcta.id && !distractores.some(d => d.id === azar.id)) {
        distractores.push(azar);
      }
    }

    // Mezclar las 3 opciones
    const opciones = [correcta, ...distractores].sort(() => Math.random() - 0.5);

    const nuevaPregunta = { correcta, opciones };
    setPregunta(nuevaPregunta);

    // Esperar a que termine la guía de la sección antes de preguntar
    despues(() => {
      alTerminarVoz(() => speakText(`¿Dónde está: ${correcta.textoPronunciacion}?`));
    }, 250);
  }, [despues]);

  useEffect(() => {
    generarNuevaPregunta();
  }, [generarNuevaPregunta]);

  const handleReproducirInstruccion = () => {
    // Mientras se celebra un acierto no se repite la pregunta anterior
    if (!pregunta || acierto) return;
    soundEffects.playPop();
    speakText(`¿Dónde está: ${pregunta.correcta.textoPronunciacion}?`);
  };

  const handleSeleccionarOpcion = (opcion: Palabra) => {
    if (!pregunta || opcionSeleccionada !== null) return;

    setOpcionSeleccionada(opcion.id);
    const esCorrecto = opcion.id === pregunta.correcta.id;
    setAcierto(esCorrecto);

    if (esCorrecto) {
      soundEffects.playSuccess();
      onAddStar();
      setRacha(prev => prev + 1);

      // Mega fiesta de confeti
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.6 }
      });

      const frase = FRASES_CHILENAS_MOTIVACION[Math.floor(Math.random() * FRASES_CHILENAS_MOTIVACION.length)];
      // Pasar a la siguiente automáticamente al terminar de festejar
      speakText(`${frase} ¡Es ${opcion.palabra}!`, {
        onSettled: () => despues(generarNuevaPregunta, 600)
      });
    } else {
      soundEffects.playGentleEncouragement();
      // Permitir intentar de nuevo cuando termine la explicación
      speakText(`Ese es ${opcion.palabra}. ¿Dónde está ${pregunta.correcta.textoPronunciacion}? ¡Inténtalo de nuevo!`, {
        onSettled: () => {
          setOpcionSeleccionada(null);
          setAcierto(null);
        }
      });
    }
  };

  if (!pregunta) return null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2 space-y-6">
      <div className="bg-[#4ECDC4] rounded-[40px] border-4 border-[#45B7AF] shadow-[0_12px_0_0_#45B7AF] p-6 sm:p-10 flex flex-col items-center text-center text-white relative overflow-hidden">
        {/* Top Header Bento Badges */}
        <div className="flex items-center justify-between w-full max-w-lg mb-3">
          <span className="px-4 py-1.5 bg-white/90 text-[#1A535C] rounded-full font-black text-xs uppercase tracking-wider shadow-sm flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-[#4ECDC4]" />
            <span>Asociación Visual y Auditiva</span>
          </span>

          <span className="px-4 py-1.5 bg-[#FFE66D] text-[#1A535C] rounded-full font-black text-xs uppercase tracking-wider shadow-sm flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-[#1A535C]" />
            <span>Racha: {racha}</span>
          </span>
        </div>

        {/* Audio question prompt in Bento Style */}
        <div className="my-4 flex flex-col items-center">
          <p className="text-lg sm:text-xl font-black text-white/90 uppercase tracking-wide mb-2">
            Escucha a la ranita y encuentra la tarjeta:
          </p>

          <button
            onClick={handleReproducirInstruccion}
            className="px-8 py-5 rounded-[32px] bg-[#FFE66D] hover:bg-[#fed049] text-[#1A535C] font-black text-2xl sm:text-3xl border-4 border-[#F1C40F] shadow-[0_8px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center gap-3 transition-all hover:scale-105"
            aria-label="Repetir palabra a buscar"
          >
            <Volume2 className="w-8 h-8 text-[#1A535C] animate-pulse" />
            <span className="uppercase tracking-tight">¿Dónde está "{pregunta.correcta.palabra}"?</span>
          </button>
        </div>

        {/* 3 Big Bento Cards for Options */}
        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 my-6">
          {pregunta.opciones.map((opcion) => {
            const isChosen = opcionSeleccionada === opcion.id;
            const isWinner = isChosen && acierto;
            const isWrong = isChosen && !acierto;

            return (
              <button
                key={opcion.id}
                onClick={() => handleSeleccionarOpcion(opcion)}
                disabled={opcionSeleccionada !== null && isWinner}
                aria-label={opcion.palabra}
                className={`min-h-[170px] sm:min-h-[200px] p-6 rounded-[32px] border-4 flex flex-col items-center justify-center transition-all relative overflow-hidden select-none cursor-pointer ${
                  isWinner
                    ? 'bg-[#FFE66D] border-[#F1C40F] text-[#1A535C] shadow-[0_8px_0_0_#F1C40F] ring-8 ring-white/50 scale-105 animate-bounce'
                    : isWrong
                    ? 'bg-white text-[#FF6B6B] border-[#FF6B6B] shadow-md animate-pulse'
                    : 'bg-white text-[#1A535C] border-white shadow-[0_8px_0_0_#3aa59e] hover:scale-105 active:translate-y-1 active:shadow-none'
                }`}
              >
                {/* Visual Icon / Emoji */}
                {(() => {
                  const isImage = /^\/?assets\/|^\//.test(opcion.apoyoVisual) || /^data:|^https?:/.test(opcion.apoyoVisual);
                  return isImage ? (
                    <img src={opcion.apoyoVisual} alt="" className="w-24 h-24 sm:w-32 sm:h-32 object-cover object-center mb-2" draggable={false} />
                  ) : (
                    <span className="text-7xl sm:text-8xl filter drop-shadow-md transition-transform mb-2">{opcion.apoyoVisual}</span>
                  );
                })()}

                {/* Big Word Label */}
                <span className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  {opcion.palabra}
                </span>

                {isWinner && (
                  <div className="absolute top-3 right-3 text-2xl animate-spin">
                    ⭐
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback message */}
        {acierto !== null && (
          <div
            className={`px-6 py-3 rounded-2xl font-black text-lg my-2 flex items-center gap-2 ${
              acierto
                ? 'bg-[#FFE66D] text-[#1A535C] border-2 border-[#F1C40F] shadow-md animate-bounce'
                : 'bg-white/90 text-[#FF6B6B] border-2 border-white shadow-sm'
            }`}
          >
            <Sparkles className="w-6 h-6 text-[#1A535C]" />
            <span>
              {acierto
                ? '¡Súper bacán! ¡Acertaste! ⭐⭐⭐'
                : '¡Casi casi! Intenta con otra tarjeta.'}
            </span>
          </div>
        )}

        {/* Next question manual button */}
        <div className="mt-4 pt-4 border-t-2 border-white/30 w-full flex items-center justify-center">
          <button
            onClick={() => {
              soundEffects.playPop();
              generarNuevaPregunta();
            }}
            className="px-6 py-3.5 rounded-2xl bg-[#1A535C] hover:bg-[#154249] text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_0_#0e383e] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all"
          >
            <RefreshCw className="w-4 h-4 text-[#4ECDC4]" />
            <span>Jugar con otra palabra</span>
          </button>
        </div>
      </div>
    </div>
  );
};
