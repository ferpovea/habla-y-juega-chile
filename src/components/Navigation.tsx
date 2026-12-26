import React from 'react';
import { SeccionApp } from '../types';
import { soundEffects, speakText } from '../utils/audio';

interface NavigationProps {
  seccionActual: SeccionApp;
  onCambiarSeccion: (seccion: SeccionApp) => void;
}

interface ItemMenu {
  id: SeccionApp;
  icono: string;
  titulo: string;
  subtitulo: string;
  bentoBg: string;
  bentoBorder: string;
  bentoShadow: string;
  bentoText: string;
  audioGuia: string;
}

const ITEMS_MENU: ItemMenu[] = [
  {
    id: 'aprende',
    icono: '🔤',
    titulo: 'Aprende Jugando',
    subtitulo: 'Vocabulario y Sílabas',
    bentoBg: 'bg-[#FFE66D]',
    bentoBorder: 'border-[#F1C40F]',
    bentoShadow: 'shadow-[0_8px_0_0_#F1C40F]',
    bentoText: 'text-[#1A535C]',
    audioGuia: '¡Aprende Jugando! Toca las tarjetas para escuchar cómo se dicen las palabras.'
  },
  {
    id: 'vocales',
    icono: '🅰️',
    titulo: 'Las Vocales',
    subtitulo: 'A - E - I - O - U',
    bentoBg: 'bg-[#FF8B94]',
    bentoBorder: 'border-[#FF6B6B]',
    bentoShadow: 'shadow-[0_8px_0_0_#FF6B6B]',
    bentoText: 'text-white',
    audioGuia: '¡Las Vocales! Aprende cómo poner tu boquita con A, E, I, O, U y palabras de ejemplo.'
  },
  {
    id: 'silabario',
    icono: '📖',
    titulo: 'Silabario',
    subtitulo: 'Ma, Pa, La, Ta...',
    bentoBg: 'bg-[#55E6C1]',
    bentoBorder: 'border-[#25CCF7]',
    bentoShadow: 'shadow-[0_8px_0_0_#25CCF7]',
    bentoText: 'text-[#1A535C]',
    audioGuia: '¡El Silabario! Aprende las letras consonantes, sus sílabas y palabras de ejemplo.'
  },
  {
    id: 'reto_r',
    icono: '🐸',
    titulo: 'El Reto de la R',
    subtitulo: 'Praxias y Sonido R',
    bentoBg: 'bg-[#4ECDC4]',
    bentoBorder: 'border-[#45B7AF]',
    bentoShadow: 'shadow-[0_8px_0_0_#45B7AF]',
    bentoText: 'text-white',
    audioGuia: '¡El Reto de la R! Mueve tu lengüita como un conejito o haz rugir el motor.'
  },
  {
    id: 'repite',
    icono: '🎤',
    titulo: 'Toca y Repite',
    subtitulo: 'Micrófono Mágico',
    bentoBg: 'bg-[#FF6B6B]',
    bentoBorder: 'border-[#E65B5B]',
    bentoShadow: 'shadow-[0_8px_0_0_#E65B5B]',
    bentoText: 'text-white',
    audioGuia: '¡Toca y Repite! Escucha la palabra y háblale al micrófono gigante.'
  },
  {
    id: 'recompensas',
    icono: '🏆',
    titulo: 'Minijuego',
    subtitulo: 'Adivina y Gana Estrellas',
    bentoBg: 'bg-[#A29BFE]',
    bentoBorder: 'border-[#6C5CE7]',
    bentoShadow: 'shadow-[0_8px_0_0_#6C5CE7]',
    bentoText: 'text-white',
    audioGuia: '¡Minijuego de Recompensas! Escucha la palabra y elige el dibujo correcto.'
  }
];

export const Navigation: React.FC<NavigationProps> = ({ seccionActual, onCambiarSeccion }) => {
  const handleClick = (item: ItemMenu) => {
    soundEffects.playPop();
    onCambiarSeccion(item.id);
    speakText(item.audioGuia);
  };

  return (
    <nav className="w-full max-w-6xl mx-auto px-2 sm:px-4 sm:py-2">
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6">
        {ITEMS_MENU.map((item) => {
          const isSelected = seccionActual === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              aria-label={`${item.titulo}: ${item.subtitulo}`}
              aria-current={isSelected ? 'page' : undefined}
              className={`min-h-14 sm:min-h-[110px] p-1 sm:p-3.5 rounded-2xl sm:rounded-[26px] flex flex-col items-center justify-center text-center transition-all duration-200 relative overflow-hidden select-none border-4 ${
                isSelected
                  ? `${item.bentoBg} ${item.bentoBorder} ${item.bentoShadow} scale-[1.02] z-10 translate-y-[-2px]`
                  : 'bg-white hover:bg-[#FFF9E6] border-[#F0F0F0] shadow-[0_5px_0_0_#E0E0E0] opacity-90 hover:opacity-100'
              } active:translate-y-1 active:shadow-none`}
            >
              {isSelected && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-ping" />
              )}
              <span aria-hidden="true" className="text-2xl sm:text-3xl filter drop-shadow-sm sm:mb-1">
                {item.icono}
              </span>
              <span className={`hidden sm:block text-xs sm:text-sm font-black uppercase tracking-tight leading-tight ${isSelected ? item.bentoText : 'text-[#1A535C]'}`}>
                {item.titulo}
              </span>
              <span className={`hidden sm:block text-[10px] sm:text-[11px] font-bold mt-0.5 leading-snug line-clamp-1 ${isSelected ? (item.id === 'aprende' || item.id === 'silabario' ? 'text-[#1A535C]/80' : 'text-white/90') : 'text-gray-500'}`}>
                {item.subtitulo}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
