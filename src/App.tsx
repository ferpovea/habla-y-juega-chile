import { useState, useEffect } from 'react';
import { SeccionApp } from './types';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { FlashcardsModule } from './components/FlashcardsModule';
import { VocalesModule } from './components/VocalesModule';
import { SilabarioModule } from './components/SilabarioModule';
import { RetoRModule } from './components/RetoRModule';
import { TocaYRepiteModule } from './components/TocaYRepiteModule';
import { QuizModule } from './components/QuizModule';
import { AvisoVoz } from './components/AvisoVoz';
import { soundEffects, speakText } from './utils/audio';
import { Heart, HelpCircle } from 'lucide-react';

export default function App() {
  const [seccionActual, setSeccionActual] = useState<SeccionApp>('aprende');
  const [estrellas, setEstrellas] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('habla_chile_estrellas');
      return saved ? parseInt(saved, 10) : 0;
    }
    return 0;
  });
  const [hasStartedAudio, setHasStartedAudio] = useState(false);

  useEffect(() => {
    localStorage.setItem('habla_chile_estrellas', estrellas.toString());
  }, [estrellas]);

  const handleAddStar = () => {
    setEstrellas((prev) => prev + 1);
  };

  const handleFirstInteraction = () => {
    if (!hasStartedAudio) {
      setHasStartedAudio(true);
      soundEffects.playPop();
    }
  };

  return (
    <div
      onClick={handleFirstInteraction}
      className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/40 to-yellow-50/50 flex flex-col font-['Fredoka',sans-serif] text-amber-950 select-none pb-12"
    >
      {/* Header with mascot, stars & audio controls */}
      <Header
        stars={estrellas}
      />

      <AvisoVoz />

      {/* Main 4-Section Giant Navigation Bar */}
      <div className="py-2">
        <Navigation
          seccionActual={seccionActual}
          onCambiarSeccion={(nuevaSeccion) => setSeccionActual(nuevaSeccion)}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-2 flex flex-col items-center">
        {seccionActual === 'aprende' && (
          <FlashcardsModule onAddStar={handleAddStar} />
        )}

        {seccionActual === 'vocales' && (
          <VocalesModule onAddStar={handleAddStar} />
        )}

        {seccionActual === 'silabario' && (
          <SilabarioModule onAddStar={handleAddStar} />
        )}

        {seccionActual === 'reto_r' && (
          <RetoRModule onAddStar={handleAddStar} />
        )}

        {seccionActual === 'repite' && (
          <TocaYRepiteModule onAddStar={handleAddStar} />
        )}

        {seccionActual === 'recompensas' && (
          <QuizModule onAddStar={handleAddStar} />
        )}
      </main>

      {/* Chilean Educational Footer */}
      <footer className="mt-8 border-t-2 border-amber-200/80 bg-white/60 py-6 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-amber-900">
            <span>🇨🇱 Hecho para niños de 4 años en Chile</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              Fonoaudiología Infantil
            </span>
          </div>
          <p className="text-xs text-amber-800/80 font-medium">
            Vocabulario 100% chileno: choclo, palta, frutilla, chomba, quiltro, añañuca, copihue. Enfoque preventivo y terapéutico para el rotacismo y la conciencia fonológica.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => {
                soundEffects.playPop();
                speakText('¡Habla y Juega Chile te ayuda a pronunciar clarito mientras te diviertes!');
              }}
              className="text-xs font-bold text-amber-700 hover:text-amber-900 underline flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>¿Cómo jugar?</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
