import React from 'react';
import { DICCIONARIO_CHILE } from '../data/diccionario';
import { frase } from '../data/frases';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEffects, speakText } from '../utils/audio';

interface HeaderProps {
  stars: number;
}

export const Header: React.FC<HeaderProps> = ({ stars }) => {
  const [isMuted, setIsMuted] = React.useState(false);

  const toggleMute = () => {
    const newState = !isMuted;
    setIsMuted(newState);
    soundEffects.toggleSound(!newState);
  };

  const handleMascotClick = () => {
    soundEffects.playPop();
    speakText(frase('saludo'));
  };

  return (
    <header className="bg-[#FFF9E6]/95 backdrop-blur-md sticky top-0 z-30 px-3 py-2 sm:py-4 sm:px-8 border-b-4 border-[#1A535C]/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Bento Mascot & Title */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={handleMascotClick}
            className="bg-[#FF6B6B] w-12 h-12 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center shadow-lg transform rotate-[-2deg] border-4 border-[#E65B5B] active:scale-95 transition-transform hover:rotate-0"
            title="¡Toca a Rocío la ranita para saludarte!"
            aria-label="Mascota Rocío la ranita"
          >
            <span className="text-3xl sm:text-4xl">🐸</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-3xl font-black text-[#1A535C] tracking-tight uppercase">
                ¡Habla <span className="text-[#C92A2A]">Chile!</span>
              </h1>
              <span className="bg-[#4ECDC4]/20 text-[#1A535C] font-black text-xs px-2.5 py-1 rounded-full uppercase hidden sm:inline-block border border-[#4ECDC4]/40">
                🇨🇱 4 Años
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#4ECDC4] hidden xs:block">
              {DICCIONARIO_CHILE.length} Palabras al Azar • Fonemas, R y Vocabulario
            </p>
          </div>
        </div>

        {/* Bento Stars Counter & Tools */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bento Star Counter */}
          <div
            className="flex items-center gap-2 px-4 py-2 bg-[#FFE66D] rounded-2xl shadow-[0_4px_0_0_#F1C40F] border-2 border-[#F1C40F] text-[#1A535C] font-black text-base sm:text-lg"
            title="Tus estrellitas ganadas"
          >
            <span className="text-xl">⭐</span>
            <span>{stars}</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleMute}
            className={`p-3 rounded-2xl shadow-md border-b-4 transition-all active:translate-y-1 active:border-b-0 ${
              isMuted
                ? 'bg-[#FF6B6B]/20 text-[#C92A2A] border-[#FF6B6B]/40'
                : 'bg-white text-[#1A535C] border-gray-200 hover:bg-gray-50'
            }`}
            title={isMuted ? 'Activar Sonidos' : 'Silenciar Sonidos'}
            aria-label="Control de sonido"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-[#C92A2A]" /> : <Volume2 className="w-5 h-5 text-[#1A535C]" />}
          </button>

        </div>
      </div>
    </header>
  );
};
