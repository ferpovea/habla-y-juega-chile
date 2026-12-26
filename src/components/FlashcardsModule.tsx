import React, { useState, useEffect } from 'react';
import { useProgresoContext } from '../hooks/useProgreso';
import { ApoyoVisual } from './ApoyoVisual';
import { frase } from '../data/frases';
import { Volume2, ChevronLeft, ChevronRight, Sparkles, Star, Dices, Shuffle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DICCIONARIO_CHILE, obtenerOracionPalabra } from '../data/diccionario';
import { Palabra, CategoriaId, TipoR } from '../types';
import { soundEffects, speakText, speakWordSlow, speakSyllable, silabaDe, stopSpeaking, type Motivo } from '../utils/audio';
import { useTemporizadores } from '../hooks/useTemporizadores';

const ETIQUETAS_R: Record<Exclude<TipoR, 'no'>, { texto: string; color: string }> = {
  suave: { texto: 'R Suave (1 golpe)', color: 'bg-[#4ECDC4] text-white border-[#45B7AF]' },
  fuerte: { texto: 'R Fuerte (RR)', color: 'bg-[#FF6B6B] text-white border-[#E65B5B]' },
  traba: { texto: 'R con amigas', color: 'bg-[#A29BFE] text-white border-[#6C5CE7]' },
  final: { texto: 'R al final de la sílaba', color: 'bg-[#FFE66D] text-[#1A535C] border-[#F1C40F]' }
};

export const FlashcardsModule: React.FC = () => {
  const { registrar, logrados } = useProgresoContext();
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<CategoriaId | 'todas'>('todas');
  const [indiceActual, setIndiceActual] = useState(0);
  const [modoAleatorio, setModoAleatorio] = useState(true);
  const palabrasAprendidas = logrados('palabras');
  const [estaHablando, setEstaHablando] = useState(false);
  const [silabaActiva, setSilabaActiva] = useState<string | null>(null);
  const [oracionActiva, setOracionActiva] = useState(false);
  const [masOpciones, setMasOpciones] = useState(false);
  const despues = useTemporizadores();

  // Filtrado de palabras
  const palabrasFiltradas = React.useMemo(() => {
    if (categoriaSeleccionada === 'todas') return DICCIONARIO_CHILE;
    return DICCIONARIO_CHILE.filter(p => p.categoria === categoriaSeleccionada);
  }, [categoriaSeleccionada]);

  // Al cambiar categoría, si el modo aleatorio está activo, seleccionar palabra al azar
  useEffect(() => {
    if (modoAleatorio && palabrasFiltradas.length > 0) {
      const azar = Math.floor(Math.random() * palabrasFiltradas.length);
      setIndiceActual(azar);
    } else {
      setIndiceActual(0);
    }
  }, [categoriaSeleccionada, modoAleatorio, palabrasFiltradas.length]);

  const palabraActual: Palabra = palabrasFiltradas[indiceActual] || palabrasFiltradas[0];

  const handleTocarSilaba = (silaba: string, indice: number) => {
    soundEffects.playPop();
    const voz = silabaDe(palabraActual, indice);
    speakSyllable(voz.texto, {
      rSuave: voz.rSuave,
      onSettled: () => setSilabaActiva(prev => (prev === silaba ? null : prev))
    });
    setSilabaActiva(silaba);
  };

  const handleReproducir = (palabra: Palabra) => {
    soundEffects.playPop();
    speakText(palabra.textoPronunciacion, {
      rate: 0.88,
      onSettled: () => setEstaHablando(false)
    });
    setEstaHablando(true);
  };

  const handlePronunciarDespacio = (palabra: Palabra) => {
    soundEffects.playPop();
    speakWordSlow(palabra, undefined, {
      includeFullWordAfter: false,
      onSettled: () => setEstaHablando(false)
    });
    setEstaHablando(true);
  };

  const handleEscucharOracion = (palabra: Palabra) => {
    soundEffects.playPop();
    const oracion = palabra.oracion || obtenerOracionPalabra(palabra);
    speakText(oracion, {
      rate: 0.86,
      onSettled: () => {
        setOracionActiva(false);
        setEstaHablando(false);
      }
    });
    setOracionActiva(true);
    setEstaHablando(true);
  };

  // Reproducir palabra al azar
  const handlePalabraAlAzar = () => {
    soundEffects.playPop();
    if (palabrasFiltradas.length <= 1) {
      handleReproducir(palabrasFiltradas[0]);
      return;
    }
    let nuevoIndice = indiceActual;
    while (nuevoIndice === indiceActual) {
      nuevoIndice = Math.floor(Math.random() * palabrasFiltradas.length);
    }
    setIndiceActual(nuevoIndice);
    const elegida = palabrasFiltradas[nuevoIndice];
    handleReproducir(elegida);
  };

  const handleSiguiente = () => {
    soundEffects.playPop();
    if (modoAleatorio && palabrasFiltradas.length > 1) {
      let nuevo = indiceActual;
      while (nuevo === indiceActual) {
        nuevo = Math.floor(Math.random() * palabrasFiltradas.length);
      }
      setIndiceActual(nuevo);
      handleReproducir(palabrasFiltradas[nuevo]);
    } else {
      const siguiente = (indiceActual + 1) % palabrasFiltradas.length;
      setIndiceActual(siguiente);
      handleReproducir(palabrasFiltradas[siguiente]);
    }
  };

  const handleAnterior = () => {
    soundEffects.playPop();
    const anterior = (indiceActual - 1 + palabrasFiltradas.length) % palabrasFiltradas.length;
    setIndiceActual(anterior);
    handleReproducir(palabrasFiltradas[anterior]);
  };

  // Cambiar de palabra al terminar la celebración, salvo que se haya interrumpido
  const pasarALaSiguiente = (motivo: Motivo) => {
    if (motivo === 'cancelado') return;
    despues(handleSiguiente, 400);
  };

  const handleMarcarAprendida = (palabra: Palabra) => {
    const yaAprendida = palabrasAprendidas.has(palabra.id);
    if (!yaAprendida) {
      soundEffects.playSuccess();
      registrar('palabras', palabra.id);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
      speakText(`${frase('celebracion')} ¡Aprendiste ${palabra.palabra}!`, { onSettled: pasarALaSiguiente });
    } else {
      registrar('palabras', palabra.id);
      soundEffects.playPop();
      speakText(`¡Ya te sabes ${palabra.palabra}! ¡Vamos por la siguiente!`, { onSettled: pasarALaSiguiente });
    }
  };

  const categorias = [
    { id: 'todas', nombre: 'Todas', emoji: '🌟', color: 'bg-[#FFE66D] text-[#1A535C] border-[#F1C40F]' },
    { id: 'vocales_consonantes', nombre: 'Vocales y Consonantes', emoji: '🔤', color: 'bg-[#FF6B6B] text-white border-[#E65B5B]' },
    { id: 'r_suave', nombre: 'R Suave', emoji: '🍐', color: 'bg-[#4ECDC4] text-white border-[#45B7AF]' },
    { id: 'r_fuerte', nombre: 'R Fuerte y RR', emoji: '🦁', color: 'bg-[#FF6B6B] text-white border-[#E65B5B]' },
    { id: 'r_traba', nombre: 'R con amigas (tr, br, fr)', emoji: '🚂', color: 'bg-[#A29BFE] text-white border-[#6C5CE7]' },
    { id: 'chile', nombre: 'Chile Lindo', emoji: '🇨🇱', color: 'bg-[#A29BFE] text-white border-[#6C5CE7]' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto px-1 sm:px-4 space-y-4">
      {palabraActual && (
        <div className="bg-[#FFE66D] rounded-[32px] p-3 sm:p-8 shadow-[0_8px_0_0_#F1C40F] border-4 border-[#F1C40F] flex flex-col items-center text-center">
          <button
            onClick={() => handleReproducir(palabraActual)}
            className={`bg-white/80 w-full max-w-xs py-2 rounded-[32px] border-4 border-dashed border-[#F1C40F] cursor-pointer active:scale-95 transition-transform ${
              estaHablando ? 'animate-bounce ring-4 ring-white' : ''
            }`}
            title="¡Toca para escuchar!"
            aria-label={`Escuchar ${palabraActual.palabra}`}
          >
            <ApoyoVisual apoyo={palabraActual.apoyoVisual} className="text-8xl sm:text-9xl leading-tight" />
          </button>

          <h2 className="text-4xl sm:text-7xl font-black text-[#1A535C] tracking-tight uppercase mt-2 break-words max-w-full">
            {palabraActual.palabra}
          </h2>

                {/* Syllables Bento Interactive Pills */}
                <div className="flex flex-col items-center my-1">
                  <span className="text-[11px] font-black uppercase text-[#1A535C] tracking-wider mb-1.5 flex items-center gap-1.5">
                    <span>🔊 Toca cada sílaba</span>
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {palabraActual.silabas.map((silaba, idx) => {
                      const isActive = silabaActiva === silaba;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleTocarSilaba(silaba, idx)}
                          className={`px-4 py-1 rounded-2xl font-black text-2xl sm:text-3xl border-3 transition-all cursor-pointer select-none active:scale-95 ${
                            isActive
                              ? 'bg-[#1A535C] text-white border-[#1A535C] shadow-none translate-y-1 scale-110 ring-4 ring-[#FFE66D]'
                              : 'bg-white/95 text-[#1A535C] border-[#F1C40F] shadow-[0_4px_0_0_#F1C40F] hover:bg-white hover:scale-105 active:translate-y-1 active:shadow-none'
                          }`}
                          title={`Toca para escuchar "${silaba}"`}
                          aria-label={`Escuchar sílaba ${silaba}`}
                        >
                          {silaba}
                        </button>
                      );
                    })}
                  </div>
                </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-lg mt-2">
            <button
              onClick={() => handleReproducir(palabraActual)}
              className="min-h-20 bg-[#FF6B6B] text-[#0B2E33] rounded-3xl font-black text-xs sm:text-base flex flex-col items-center justify-center gap-1 shadow-[0_6px_0_0_#E65B5B] active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <Volume2 className="w-8 h-8" aria-hidden="true" />
              <span>ESCUCHAR</span>
            </button>
            <button
              onClick={() => handlePronunciarDespacio(palabraActual)}
              className="min-h-20 bg-[#4ECDC4] text-[#0B2E33] rounded-3xl font-black text-xs sm:text-base flex flex-col items-center justify-center gap-1 shadow-[0_6px_0_0_#45B7AF] active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <span className="text-2xl leading-8" aria-hidden="true">🐢</span>
              <span>DESPACITO</span>
            </button>
            <button
              onClick={handleSiguiente}
              className="min-h-20 bg-[#1A535C] text-white rounded-3xl font-black text-xs sm:text-base flex flex-col items-center justify-center gap-1 shadow-[0_6px_0_0_#0e383e] active:translate-y-1 active:shadow-none cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" aria-hidden="true" />
              <span>SIGUIENTE</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMasOpciones(v => !v)}
            aria-expanded={masOpciones}
            className="mt-4 min-h-12 px-5 rounded-2xl bg-white text-[#1A535C] font-black text-sm border-2 border-[#F1C40F] cursor-pointer"
          >
            {masOpciones ? 'Ocultar opciones' : 'Más opciones'}
          </button>
        </div>
      )}

      {masOpciones && palabraActual && (
        <>
          <div className="bg-white rounded-[32px] p-4 sm:p-6 border-4 border-[#F1C40F] flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full font-black text-xs uppercase bg-[#FFF9E6] text-[#1A535C]">
                {palabraActual.categoriaNombre}
              </span>
              {palabraActual.tipoR !== 'no' && (
                <span className={`px-3 py-1 rounded-full font-black text-xs uppercase border ${ETIQUETAS_R[palabraActual.tipoR].color}`}>
                  {ETIQUETAS_R[palabraActual.tipoR].texto}
                </span>
              )}
              <span className="text-xs font-black text-[#1A535C]">
                Fonema clave: {palabraActual.fonemaDestacado}
              </span>
            </div>

                {/* Oración interactiva asociada a la palabra */}
                <div
                  className={`mt-2 mb-4 p-3.5 sm:p-4 rounded-2xl border-2 transition-all max-w-lg w-full text-left ${
                    oracionActiva
                      ? 'bg-[#FFE66D] border-[#1A535C] shadow-md ring-4 ring-[#1A535C]/20 scale-[1.02]'
                      : 'bg-white/80 border-white shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-black uppercase text-[#1A535C] tracking-wider flex items-center gap-1.5">
                      <span>💬 Oración:</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleEscucharOracion(palabraActual)}
                      className="text-xs font-black text-[#1A535C] hover:text-[#C92A2A] flex items-center gap-1 cursor-pointer bg-[#FFE66D]/80 hover:bg-[#FFE66D] px-2 py-0.5 rounded-full transition-colors"
                      title="Toca para oír la oración"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Oír</span>
                    </button>
                  </div>
                  <p className="text-base sm:text-lg font-black text-[#1A535C] leading-snug">
                    "{palabraActual.oracion || obtenerOracionPalabra(palabraActual)}"
                  </p>
                  {palabraActual.descripcionChilena && palabraActual.descripcionChilena !== (palabraActual.oracion || obtenerOracionPalabra(palabraActual)) && (
                    <p className="text-xs font-semibold text-[#1A535C] mt-1 italic">
                      {palabraActual.descripcionChilena}
                    </p>
                  )}
                </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => handleMarcarAprendida(palabraActual)}
                className={`px-6 py-4 rounded-[26px] font-black text-base sm:text-lg flex items-center gap-2 shadow-[0_8px_0_0_#0e383e] active:translate-y-1 active:shadow-none transition-all cursor-pointer ${
                  palabrasAprendidas.has(palabraActual.id)
                    ? 'bg-[#1A535C] text-[#FFE66D]'
                    : 'bg-[#1A535C] hover:bg-[#154249] text-white'
                }`}
              >
                <Star className={`w-6 h-6 ${palabrasAprendidas.has(palabraActual.id) ? 'fill-[#FFE66D]' : 'fill-white'}`} />
                <span>{palabrasAprendidas.has(palabraActual.id) ? '¡APRENDIDA! ⭐' : '¡ME LA SÉ!'}</span>
              </button>

              <button
                onClick={handlePalabraAlAzar}
                className="bg-[#A29BFE] hover:bg-[#8e85fd] text-[#0B2E33] px-5 py-4 rounded-[26px] font-black text-base sm:text-lg flex items-center gap-2.5 shadow-[0_8px_0_0_#6C5CE7] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
                title={`Elegir y escuchar una palabra al azar de las ${DICCIONARIO_CHILE.length}`}
                aria-label="Palabra al azar"
              >
                <Dices className="w-6 h-6" />
                <span>AL AZAR 🎲</span>
              </button>
            </div>

            {/* Bento Previous / Next row with Random Mode toggle */}
            <div className="flex items-center justify-between gap-4 mt-6 pt-4 border-t-2 border-[#F1C40F]/60">
              <button
                onClick={handleAnterior}
                className="bg-white hover:bg-gray-50 text-[#1A535C] px-5 py-3 rounded-2xl border-3 border-gray-200 shadow-md font-black text-sm flex items-center gap-2 active:scale-95 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playPop();
                    setModoAleatorio(prev => !prev);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-black text-xs uppercase flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                    modoAleatorio
                      ? 'bg-[#1A535C] text-[#FFE66D] border-[#1A535C] shadow-sm'
                      : 'bg-white text-gray-500 border-gray-300'
                  }`}
                  title="Activar o desactivar reproducción aleatoria al pulsar Siguiente"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Modo al azar: {modoAleatorio ? 'SÍ 🎲' : 'NO'}</span>
                </button>
                <span className="text-xs font-black uppercase text-[#6B5700] hidden sm:inline">
                  {indiceActual + 1} / {palabrasFiltradas.length}
                </span>
              </div>
            </div>
          </div>

      {/* Category selector chips in Bento style */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none px-1">
        {categorias.map((cat) => {
          const isSelected = categoriaSeleccionada === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                soundEffects.playPop();
                stopSpeaking();
                setCategoriaSeleccionada(cat.id as CategoriaId | 'todas');
                setIndiceActual(0);
              }}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wide whitespace-nowrap flex items-center gap-2 transition-all border-3 ${
                isSelected
                  ? 'bg-[#1A535C] text-white border-[#1A535C] shadow-[0_4px_0_0_#0e383e] scale-105'
                  : 'bg-white text-[#1A535C] border-gray-200 shadow-sm hover:border-[#1A535C]/30'
              } active:scale-95`}
            >
              <span className="text-xl">{cat.emoji}</span>
              <span>{cat.nombre}</span>
            </button>
          );
        })}
      </div>

      {/* Bento Grid: Mini Word Bank */}
      <div className="bg-white rounded-[36px] p-6 sm:p-8 shadow-[0_12px_0_0_#E0E0E0] border-4 border-[#F0F0F0]">
        <h3 className="text-base font-black text-[#1A535C] uppercase tracking-wide mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#F1C40F]" />
          <span>Gran Diccionario Chileno ({DICCIONARIO_CHILE.length} palabras • {palabrasFiltradas.length} disponibles):</span>
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {palabrasFiltradas.map((palabra, idx) => {
            const isSelected = idx === indiceActual;
            const isLearned = palabrasAprendidas.has(palabra.id);
            return (
              <button
                key={palabra.id}
                onClick={() => {
                  soundEffects.playPop();
                  setIndiceActual(idx);
                  handleReproducir(palabra);
                }}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center border-3 transition-all ${
                  isSelected
                    ? 'bg-[#FFE66D] border-[#F1C40F] shadow-[0_4px_0_0_#F1C40F] scale-105'
                    : 'bg-[#FFF9E6] border-amber-100 hover:border-[#4ECDC4] hover:bg-white'
                }`}
                title={palabra.palabra}
              >
                <ApoyoVisual apoyo={palabra.apoyoVisual} className="text-3xl mb-1" />
                <span className="text-xs font-black text-[#1A535C] truncate max-w-full">
                  {palabra.palabra}
                </span>
                {isLearned && <span className="text-[10px] text-[#F1C40F] font-black">⭐</span>}
              </button>
            );
          })}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
