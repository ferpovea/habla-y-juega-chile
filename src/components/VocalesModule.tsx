import React, { useState } from 'react';
import { frase } from '../data/frases';
import { VOCALES_DATA, VocalInfo } from '../data/vocalesData';
import { soundEffects, speakText, speakSyllable, silabaDe, speakSequence, partesDeSilabas } from '../utils/audio';
import { useTemporizadores } from '../hooks/useTemporizadores';
import { Volume2, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface VocalesModuleProps {
  onAddStar: () => void;
}

export const VocalesModule: React.FC<VocalesModuleProps> = ({ onAddStar }) => {
  const [indiceVocal, setIndiceVocal] = useState<number>(0);
  const [silabaActiva, setSilabaActiva] = useState<string | null>(null);
  const [aprendidas, setAprendidas] = useState<Set<string>>(new Set());

  const vocalActual: VocalInfo = VOCALES_DATA[indiceVocal];
  const despues = useTemporizadores();

  const reproducirVocalConPausa = (vocal: VocalInfo) => {
    soundEffects.playPop();
    // Pronuncia la vocal primero, espera una breve pausa y luego lee la indicación bucal
    speakSequence([
      { texto: `Vocal ${vocal.vocal}`, rate: 0.85, pausaDespues: 375 },
      { texto: vocal.sonidoDesc, rate: 0.88 }
    ]);
  };

  const handleSeleccionarVocal = (index: number) => {
    setIndiceVocal(index);
    reproducirVocalConPausa(VOCALES_DATA[index]);
  };

  const handleReproducirVocal = () => {
    reproducirVocalConPausa(vocalActual);
  };

  const handleReproducirPalabra = (palabra: string) => {
    soundEffects.playPop();
    speakText(palabra, { rate: 0.88 });
  };

  const handleTocarSilaba = (silaba: string, indice: number) => {
    soundEffects.playPop();
    const voz = silabaDe(vocalActual.palabraPrincipal, indice);
    speakSyllable(voz.texto, {
      rSuave: voz.rSuave,
      onSettled: () => setSilabaActiva(prev => (prev === silaba ? null : prev))
    });
    setSilabaActiva(silaba);
  };

  const handleEscucharOracion = () => {
    soundEffects.playPop();
    speakText(vocalActual.palabraPrincipal.oracion, { rate: 0.88 });
  };

  const handlePalabraDespacio = () => {
    soundEffects.playPop();
    const p = vocalActual.palabraPrincipal;
    speakSequence(partesDeSilabas(p, 0.72));
  };

  const handleCantarTodas = () => {
    soundEffects.playPop();
    speakText('¡Vamos a cantar las cinco vocales! A ... E ... I ... O ... U. ¡Excelente!', { rate: 0.8 });
  };

  const handleMarcarAprendida = () => {
    soundEffects.playSuccess();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
    onAddStar();

    setAprendidas((prev) => new Set([...prev, vocalActual.vocal]));
    speakText(`${frase('celebracion')} ¡Te aprendiste la vocal ${vocalActual.vocal}!`, {
      rate: 0.9,
      onSettled: (motivo) => {
        // Avanzar automáticamente a la siguiente vocal con la pausa pedagógica
        if (motivo === 'cancelado') return;
        despues(() => {
          const sig = (indiceVocal + 1) % VOCALES_DATA.length;
          setIndiceVocal(sig);
          reproducirVocalConPausa(VOCALES_DATA[sig]);
        }, 500);
      }
    });
  };

  const anteriorVocal = () => {
    const prev = (indiceVocal - 1 + VOCALES_DATA.length) % VOCALES_DATA.length;
    setIndiceVocal(prev);
    reproducirVocalConPausa(VOCALES_DATA[prev]);
  };

  const siguienteVocal = () => {
    const sig = (indiceVocal + 1) % VOCALES_DATA.length;
    setIndiceVocal(sig);
    reproducirVocalConPausa(VOCALES_DATA[sig]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Selector de Vocales A E I O U */}
      <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-[28px] border-4 border-amber-200 shadow-[0_6px_0_0_#FDE68A]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-800 border-2 border-rose-300">
              <Sparkles className="w-3.5 h-3.5" />
              FONÉTICA Y ARTICULACIÓN
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-amber-950 mt-1">
              🅰️ Las 5 Vocales Mágicas
            </h2>
            <p className="text-xs sm:text-sm text-amber-800/80 font-medium">
              Toca cada vocal para escuchar cómo poner tu boquita y una palabra de ejemplo.
            </p>
          </div>

          <button
            onClick={handleCantarTodas}
            className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-sm border-2 border-amber-500 shadow-[0_4px_0_0_#D97706] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>Cantar A - E - I - O - U</span>
          </button>
        </div>

        {/* Botones gigantes de las 5 vocales */}
        <div className="grid grid-cols-5 gap-2 sm:gap-4">
          {VOCALES_DATA.map((item, idx) => {
            const isSelected = idx === indiceVocal;
            const isCompleted = aprendidas.has(item.vocal);

            return (
              <button
                key={item.vocal}
                onClick={() => handleSeleccionarVocal(idx)}
                className={`py-3 sm:py-4 px-2 rounded-2xl sm:rounded-3xl border-4 transition-all duration-150 flex flex-col items-center justify-center relative ${
                  isSelected
                    ? `${item.colorBg} ${item.colorBorder} shadow-[0_6px_0_0_rgba(0,0,0,0.15)] scale-105 z-10 translate-y-[-2px]`
                    : 'bg-amber-50 hover:bg-amber-100/80 border-amber-200 opacity-90'
                } active:translate-y-1`}
              >
                {isCompleted && (
                  <span className="absolute -top-2 -right-1 bg-emerald-500 text-white p-0.5 rounded-full shadow">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
                <span className="text-3xl sm:text-5xl font-black leading-none">
                  {item.vocal}
                </span>
                <span className="text-xs sm:text-sm font-bold opacity-80 mt-1">
                  {item.vocalMinuscula}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tarjeta interactiva de la Vocal Seleccionada */}
      <div className={`p-6 sm:p-8 rounded-[36px] border-4 ${vocalActual.colorBorder} ${vocalActual.colorBg} shadow-[0_8px_0_0_rgba(0,0,0,0.08)] space-y-6 transition-all`}>
        {/* Cabecera de la vocal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/70 backdrop-blur-sm p-4 sm:p-5 rounded-3xl border-2 border-white/80">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white border-4 border-amber-300 shadow-inner flex items-center justify-center">
              <span className="text-4xl sm:text-6xl font-black text-amber-950">
                {vocalActual.vocal}
                <span className="text-2xl sm:text-3xl text-amber-600 font-bold ml-1">
                  {vocalActual.vocalMinuscula}
                </span>
              </span>
            </div>
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-200 text-amber-900">
                {vocalActual.nombre}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-amber-950 mt-1">
                {vocalActual.sonidoDesc}
              </h3>
              <p className="text-xs sm:text-sm text-amber-900/80 font-medium">
                {vocalActual.formaBoca}
              </p>
            </div>
          </div>

          <button
            onClick={handleReproducirVocal}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-base border-2 border-amber-500 shadow-[0_4px_0_0_#D97706] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            <span>Escuchar Vocal</span>
          </button>
        </div>

        {/* Palabra de Ejemplo Principal */}
        <div className="bg-white p-5 sm:p-7 rounded-3xl border-4 border-amber-200/80 shadow-md space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              Palabra de ejemplo para la vocal {vocalActual.vocal}
            </span>
            <span className="text-3xl filter drop-shadow">
              {vocalActual.palabraPrincipal.emoji}
            </span>
          </div>

          <div className="text-center space-y-3 py-2">
            <div className="text-6xl sm:text-8xl filter drop-shadow-md">
              {vocalActual.palabraPrincipal.emoji}
            </div>
            <h4 className="text-3xl sm:text-5xl font-black text-amber-950 tracking-tight">
              {vocalActual.palabraPrincipal.palabra}
            </h4>
            <p className="text-xs sm:text-sm text-amber-800/80 font-medium max-w-md mx-auto">
              {vocalActual.palabraPrincipal.descripcion}
            </p>
          </div>

          {/* Sílabas interactivas de la palabra */}
          <div className="bg-amber-50/70 p-4 rounded-2xl border-2 border-amber-200/70 space-y-2">
            <div className="text-center text-xs font-black uppercase text-amber-700">
              Separa y toca cada sílaba:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {vocalActual.palabraPrincipal.silabas.map((silaba, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTocarSilaba(silaba, idx)}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-xl sm:text-2xl font-black border-3 transition-all duration-150 ${
                    silabaActiva === silaba
                      ? 'bg-amber-400 border-amber-600 text-amber-950 scale-110 shadow-lg'
                      : 'bg-white border-amber-300 text-amber-900 hover:bg-amber-100 shadow-sm'
                  } active:scale-95`}
                >
                  {silaba}
                </button>
              ))}
            </div>
          </div>

          {/* Oración Ilustrada */}
          <div className="p-4 bg-orange-50/60 rounded-2xl border-2 border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm sm:text-base font-bold text-amber-950 italic text-center sm:text-left">
              "{vocalActual.palabraPrincipal.oracion}"
            </p>
            <button
              onClick={handleEscucharOracion}
              className="px-4 py-2 rounded-xl bg-orange-200 hover:bg-orange-300 text-orange-900 font-black text-xs border border-orange-400 shadow-sm active:translate-y-0.5 flex items-center gap-1.5 shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              <span>Oír oración</span>
            </button>
          </div>

          {/* Botones de acción fonoaudiológica */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              onClick={() => handleReproducirPalabra(vocalActual.palabraPrincipal.palabra)}
              className="py-3.5 px-4 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-black text-base border-2 border-teal-600 shadow-[0_4px_0_0_#0D9488] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <Volume2 className="w-5 h-5" />
              <span>Decir {vocalActual.palabraPrincipal.palabra}</span>
            </button>

            <button
              onClick={handlePalabraDespacio}
              className="py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-base border-2 border-amber-500 shadow-[0_4px_0_0_#D97706] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <span>🐢 Escuchar Despacio</span>
            </button>
          </div>
        </div>

        {/* Más palabras con la misma vocal */}
        <div className="bg-white/80 p-5 rounded-3xl border-2 border-white/90 space-y-3">
          <h5 className="text-xs sm:text-sm font-black uppercase tracking-wider text-amber-800">
            Más palabras que empiezan con {vocalActual.vocal}:
          </h5>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {vocalActual.ejemplosExtra.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleReproducirPalabra(item.palabra)}
                className="p-3 bg-white hover:bg-amber-50 rounded-2xl border-2 border-amber-200 text-center transition-all hover:scale-105 active:scale-95 shadow-sm space-y-1"
              >
                <div className="text-3xl filter drop-shadow-sm">{item.emoji}</div>
                <div className="font-black text-sm text-amber-950">{item.palabra}</div>
                <div className="text-[10px] font-bold text-amber-700/80">
                  {item.silabas.join('-')}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Botón de felicitación y avance */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={anteriorVocal}
              className="p-3 rounded-2xl bg-white border-2 border-amber-300 text-amber-900 font-bold hover:bg-amber-50 active:translate-y-0.5 transition-all"
              aria-label="Vocal anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={siguienteVocal}
              className="p-3 rounded-2xl bg-white border-2 border-amber-300 text-amber-900 font-bold hover:bg-amber-50 active:translate-y-0.5 transition-all"
              aria-label="Siguiente vocal"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <button
            onClick={handleMarcarAprendida}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg border-2 border-emerald-600 shadow-[0_6px_0_0_#059669] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
          >
            <CheckCircle2 className="w-6 h-6" />
            <span>¡Me la sé! Ganar estrella</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
