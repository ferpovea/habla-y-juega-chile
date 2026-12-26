import React, { useState } from 'react';
import { ApoyoVisual } from './ApoyoVisual';
import { frase } from '../data/frases';
import { SILABARIO_DATA, LetraSilabario, SilabaItem } from '../data/silabarioData';
import { soundEffects, speakText, speakSyllable, silabaDe, speakSequence, partesDeSilabas } from '../utils/audio';
import { rSuaveApoyada } from '../utils/voz/claves';
import { useTemporizadores } from '../hooks/useTemporizadores';
import { Volume2, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, ArrowRight, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SilabarioModuleProps {
  onAddStar: () => void;
}

// Las vocales, Q, X, W y K no forman la serie completa con las cinco vocales
const tituloSilabas = (letra: LetraSilabario) =>
  letra.silabas.length === 5 && !'aeiou'.includes(letra.id)
    ? `Sílabas de la ${letra.letra} con las 5 vocales`
    : `Sílabas con la ${letra.letra}`;

export const SilabarioModule: React.FC<SilabarioModuleProps> = ({ onAddStar }) => {
  const [indiceLetra, setIndiceLetra] = useState<number>(0);
  const [silabaActiva, setSilabaActiva] = useState<string | null>(null);
  const [letrasCompletadas, setLetrasCompletadas] = useState<Set<string>>(new Set());

  const letraActual: LetraSilabario = SILABARIO_DATA[indiceLetra];
  const despues = useTemporizadores();

  const textoVozLetra = (letra: LetraSilabario) => {
    const explicacion = letra.sonidoOnomatopeya.replace(/^¡[^!]+!\s*/, '');
    return `${letra.nombre}. ${explicacion}`;
  };

  const handleSeleccionarLetra = (index: number) => {
    soundEffects.playPop();
    setIndiceLetra(index);
    const l = SILABARIO_DATA[index];
    speakText(textoVozLetra(l), { rate: 0.88 });
  };

  const handleReproducirLetra = () => {
    soundEffects.playPop();
    speakText(textoVozLetra(letraActual), { rate: 0.86 });
  };

  const handleTocarSilaba = (silaba: string, indice: number) => {
    soundEffects.playPop();
    const voz = silabaDe(letraActual.palabraEjemplo, indice);
    speakSyllable(voz.texto, {
      rSuave: voz.rSuave,
      onSettled: () => setSilabaActiva(prev => (prev === silaba ? null : prev))
    });
    setSilabaActiva(silaba);
  };

  const handleTocarSilabaConEjemplo = (item: SilabaItem) => {
    soundEffects.playPop();
    // La R suave no se puede decir sola: ver rSuaveApoyada
    const rSuave = letraActual.id === 'r_suave';
    speakSequence(
      [
        { texto: item.silaba, esSilaba: true, rSuave, pausaDespues: 150 },
        { texto: `${rSuave ? rSuaveApoyada(item.silaba) : item.silaba} de ${item.ejemploPalabra}`, rate: 0.88 }
      ],
      { onSettled: () => setSilabaActiva(prev => (prev === item.silaba ? null : prev)) }
    );
    setSilabaActiva(item.silaba);
  };

  const handleLeerTodasSilabas = () => {
    soundEffects.playPop();
    speakSequence([
      { texto: `Sílabas con la letra ${letraActual.letra}`, rate: 0.82, pausaDespues: 250 },
      ...letraActual.silabas.map((s) => ({
        texto: s.silaba,
        esSilaba: true,
        rSuave: letraActual.id === 'r_suave',
        rate: 0.76,
        pausaDespues: 250
      }))
    ]);
  };

  const handleReproducirPalabra = (palabra: string) => {
    soundEffects.playPop();
    speakText(palabra, { rate: 0.88 });
  };

  const handleEscucharOracion = () => {
    soundEffects.playPop();
    speakText(letraActual.palabraEjemplo.oracion, { rate: 0.88 });
  };

  const handlePalabraDespacio = () => {
    soundEffects.playPop();
    const p = letraActual.palabraEjemplo;
    speakSequence(partesDeSilabas(p));
  };

  const handleCompletarLetra = () => {
    soundEffects.playSuccess();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
    onAddStar();

    setLetrasCompletadas((prev) => new Set([...prev, letraActual.id]));
    speakText(`${frase('celebracion')} ¡Completaste la ${letraActual.nombre}!`, {
      rate: 0.9,
      onSettled: (motivo) => {
        // Avanzar automáticamente a la siguiente letra
        if (motivo === 'cancelado') return;
        despues(() => {
          const sig = (indiceLetra + 1) % SILABARIO_DATA.length;
          setIndiceLetra(sig);
          speakText(`¡Ahora vamos con la ${SILABARIO_DATA[sig].nombre}!`, { rate: 0.88 });
        }, 400);
      }
    });
  };

  const anteriorLetra = () => {
    soundEffects.playPop();
    const prev = (indiceLetra - 1 + SILABARIO_DATA.length) % SILABARIO_DATA.length;
    setIndiceLetra(prev);
    speakText(SILABARIO_DATA[prev].nombre, { rate: 0.88 });
  };

  const siguienteLetra = () => {
    soundEffects.playPop();
    const sig = (indiceLetra + 1) % SILABARIO_DATA.length;
    setIndiceLetra(sig);
    speakText(SILABARIO_DATA[sig].nombre, { rate: 0.88 });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Selector de Letras del Silabario */}
      <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-[28px] border-4 border-teal-200 shadow-[0_6px_0_0_#99F6E4]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-teal-100 text-teal-800 border-2 border-teal-300">
              <Sparkles className="w-3.5 h-3.5" />
              CONSONANTES Y COMBINACIONES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-amber-950 mt-1">
              📖 El Silabario
            </h2>
            <p className="text-xs sm:text-sm text-amber-800/80 font-medium">
              Elige una letra para escuchar sus sílabas con las vocales y una palabra de ejemplo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={anteriorLetra}
              className="p-2.5 rounded-xl bg-teal-100 hover:bg-teal-200 border-2 border-teal-300 text-teal-900 active:translate-y-0.5"
              aria-label="Letra anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-black text-teal-900 bg-teal-50 px-3 py-1.5 rounded-xl border border-teal-200">
              {indiceLetra + 1} / {SILABARIO_DATA.length}
            </span>
            <button
              onClick={siguienteLetra}
              className="p-2.5 rounded-xl bg-teal-100 hover:bg-teal-200 border-2 border-teal-300 text-teal-900 active:translate-y-0.5"
              aria-label="Siguiente letra"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carrusel de fichas de letras */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
          {SILABARIO_DATA.map((item, idx) => {
            const isSelected = idx === indiceLetra;
            const isCompleted = letrasCompletadas.has(item.id);

            return (
              <button
                key={item.id}
                onClick={() => handleSeleccionarLetra(idx)}
                className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl border-3 transition-all flex flex-col items-center justify-center min-w-[58px] relative ${
                  isSelected
                    ? `${item.colorBg} ${item.colorBorder} shadow-md scale-105 z-10 translate-y-[-2px]`
                    : 'bg-white hover:bg-teal-50/80 border-slate-200 opacity-90'
                } active:scale-95`}
              >
                {isCompleted && (
                  <span className="absolute -top-1.5 -right-1 bg-emerald-500 text-white p-0.5 rounded-full shadow text-[10px]">
                    ✓
                  </span>
                )}
                <span className="text-xl sm:text-2xl font-black text-amber-950">
                  {item.letra}
                </span>
                <span className="text-[10px] font-bold text-amber-800/70">
                  {item.minuscula}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ficha Principal de la Letra */}
      <div className={`p-6 sm:p-8 rounded-[36px] border-4 ${letraActual.colorBorder} ${letraActual.colorBg} shadow-[0_8px_0_0_rgba(0,0,0,0.08)] space-y-6 transition-all`}>
        {/* Cabecera de la letra */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/75 backdrop-blur-sm p-4 sm:p-5 rounded-3xl border-2 border-white/80">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white border-4 border-teal-300 shadow-inner flex items-center justify-center">
              <span className="text-3xl sm:text-5xl font-black text-amber-950">
                {letraActual.letra}
                <span className="text-2xl sm:text-3xl text-teal-600 font-bold ml-1">
                  {letraActual.minuscula}
                </span>
              </span>
            </div>
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-teal-200 text-teal-900">
                {letraActual.nombre}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-amber-950 mt-1">
                {letraActual.sonidoOnomatopeya}
              </h3>
              <p className="text-xs sm:text-sm text-amber-900/80 font-medium">
                {letraActual.articulacionTip}
              </p>
            </div>
          </div>

          <button
            onClick={handleReproducirLetra}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-black text-base border-2 border-teal-600 shadow-[0_4px_0_0_#0D9488] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            <span>Escuchar Sonido</span>
          </button>
        </div>

        {/* Las 5 Sílabas de la Letra */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border-4 border-amber-200/80 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-teal-800 bg-teal-100 px-3 py-1 rounded-full">
              {tituloSilabas(letraActual)}
            </span>
            <button
              onClick={handleLeerTodasSilabas}
              className="px-3 py-1.5 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 font-black text-xs border border-amber-400 shadow-sm active:translate-y-0.5 flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-amber-950" />
              <span>Cantar todas ({letraActual.silabas.map((s) => s.silaba).join(', ')})</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {letraActual.silabas.map((item, idx) => {
              const isActiva = silabaActiva === item.silaba;
              return (
                <button
                  key={idx}
                  onClick={() => handleTocarSilabaConEjemplo(item)}
                  className={`p-3.5 rounded-2xl border-3 text-center transition-all duration-150 flex flex-col items-center justify-center space-y-1 ${
                    isActiva
                      ? 'bg-amber-400 border-amber-600 text-amber-950 scale-105 shadow-md'
                      : 'bg-amber-50/70 hover:bg-amber-100 border-amber-300 text-amber-900 shadow-sm'
                  } active:scale-95`}
                >
                  <span className="text-2xl sm:text-3xl font-black capitalize">
                    {item.silaba}
                  </span>
                  <ApoyoVisual apoyo={item.emoji} className="text-2xl filter drop-shadow-sm" />
                  <span className="text-xs font-bold text-amber-800/80">
                    {item.ejemploPalabra}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Palabra Principal de Ejemplo para la Letra */}
        <div className="bg-white p-5 sm:p-7 rounded-3xl border-4 border-amber-200/80 shadow-md space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              Palabra de ejemplo para la letra {letraActual.letra}
            </span>
            <span className="text-3xl filter drop-shadow">
              {letraActual.palabraEjemplo.emoji}
            </span>
          </div>

          <div className="text-center space-y-3 py-2">
            <div className="text-6xl sm:text-8xl filter drop-shadow-md">
              {letraActual.palabraEjemplo.emoji}
            </div>
            <h4 className="text-3xl sm:text-5xl font-black text-amber-950 tracking-tight">
              {letraActual.palabraEjemplo.palabra}
            </h4>
            <p className="text-xs sm:text-sm text-amber-800/80 font-medium max-w-md mx-auto">
              {letraActual.palabraEjemplo.descripcion}
            </p>
          </div>

          {/* Sílabas interactivas de la palabra */}
          <div className="bg-amber-50/70 p-4 rounded-2xl border-2 border-amber-200/70 space-y-2">
            <div className="text-center text-xs font-black uppercase text-amber-700">
              Separa y toca cada sílaba:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {letraActual.palabraEjemplo.silabas.map((silaba, idx) => (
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
              "{letraActual.palabraEjemplo.oracion}"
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
              onClick={() => handleReproducirPalabra(letraActual.palabraEjemplo.palabra)}
              className="py-3.5 px-4 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-black text-base border-2 border-teal-600 shadow-[0_4px_0_0_#0D9488] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <Volume2 className="w-5 h-5" />
              <span>Decir {letraActual.palabraEjemplo.palabra}</span>
            </button>

            <button
              onClick={handlePalabraDespacio}
              className="py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-base border-2 border-amber-500 shadow-[0_4px_0_0_#D97706] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <span>🐢 Escuchar Despacio</span>
            </button>
          </div>
        </div>

        {/* Botón de felicitación y avance */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={anteriorLetra}
              className="p-3 rounded-2xl bg-white border-2 border-teal-300 text-teal-900 font-bold hover:bg-teal-50 active:translate-y-0.5 transition-all"
              aria-label="Letra anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={siguienteLetra}
              className="p-3 rounded-2xl bg-white border-2 border-teal-300 text-teal-900 font-bold hover:bg-teal-50 active:translate-y-0.5 transition-all"
              aria-label="Siguiente letra"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <button
            onClick={handleCompletarLetra}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg border-2 border-emerald-600 shadow-[0_6px_0_0_#059669] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
          >
            <CheckCircle2 className="w-6 h-6" />
            <span>¡Lo logré! Ganar estrella</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
