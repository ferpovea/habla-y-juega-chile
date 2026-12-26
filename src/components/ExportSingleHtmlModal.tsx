import React, { useState } from 'react';
import { X, Copy, Check, Download, FileCode, Sparkles } from 'lucide-react';
import { soundEffects } from '../utils/audio';
import { DICCIONARIO_CHILE, obtenerOracionPalabra } from '../data/diccionario';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportSingleHtmlModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    soundEffects.playSuccess();
    const htmlContent = generateSingleFileHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'habla-y-juega-chile.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    soundEffects.playPop();
    const htmlContent = generateSingleFileHtml();
    navigator.clipboard.writeText(htmlContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A535C]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FFF9E6] rounded-[40px] max-w-2xl w-full p-6 sm:p-8 shadow-[0_16px_0_0_#1A535C] border-4 border-[#1A535C] relative max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={() => {
            soundEffects.playPop();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-white border-2 border-[#1A535C] shadow-sm hover:bg-[#FFE66D] text-[#1A535C] transition-all"
          aria-label="Cerrar modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-[22px] bg-[#FFE66D] border-4 border-[#F1C40F] shadow-sm flex items-center justify-center text-3xl">
            🇨🇱
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A535C] uppercase tracking-tight">
              Guardar App en 1 Solo Archivo HTML
            </h2>
            <p className="text-xs sm:text-sm text-[#1A535C]/80 font-bold uppercase tracking-wider">
              100% autónomo • Sin internet • Celular, Tablet y PC
            </p>
          </div>
        </div>

        {/* Explanation in Bento Dashed Container */}
        <div className="bg-white border-4 border-dashed border-[#4ECDC4] rounded-[28px] p-5 mb-4 text-xs sm:text-sm text-[#1A535C] space-y-2">
          <p>
            ✨ <strong>Todo incluido en un solo archivo:</strong> Gran diccionario de más de 200 palabras chilenas con oraciones y reproducción al azar, el módulo fonoaudiológico del Reto de la R, voz chilena local, efectos de audio sintetizados y el minijuego de estrellas con el diseño Bento Grid.
          </p>
          <p>
            📁 Puedes guardarlo como <code>index.html</code> o <code>habla-chile.html</code> y abrirlo directamente haciendo doble clic con Google Chrome, Edge o Safari.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
          <button
            onClick={handleDownload}
            className="w-full sm:w-1/2 py-4 px-5 rounded-[24px] bg-[#4ECDC4] hover:bg-[#38b2a9] text-white font-black text-base uppercase tracking-wide border-4 border-[#45B7AF] shadow-[0_6px_0_0_#45B7AF] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            <span>Descargar .HTML</span>
          </button>

          <button
            onClick={handleCopy}
            className="w-full sm:w-1/2 py-4 px-5 rounded-[24px] bg-[#FFE66D] hover:bg-[#fed049] text-[#1A535C] font-black text-base uppercase tracking-wide border-4 border-[#F1C40F] shadow-[0_6px_0_0_#F1C40F] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all"
          >
            {copied ? <Check className="w-5 h-5 text-[#1A535C]" /> : <Copy className="w-5 h-5" />}
            <span>{copied ? '¡Copiado al portapapeles!' : 'Copiar Código HTML'}</span>
          </button>
        </div>

        {/* Mini Preview Box */}
        <div className="mt-4 p-3.5 bg-[#1A535C] rounded-2xl text-[#FFE66D] font-mono text-xs overflow-hidden text-ellipsis whitespace-nowrap shadow-inner">
          <code>&lt;!doctype html&gt;&lt;html lang="es"&gt;&lt;head&gt;... Habla y Juega Chile (Bento Grid) ...&lt;/script&gt;&lt;/html&gt;</code>
        </div>
      </div>
    </div>
  );
};

// Generador del HTML único 100% autosuficiente para el usuario
export function generateSingleFileHtml(): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Habla y Juega Chile - Fonoaudiología y Lectoescritura Infantil</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    body {
      font-family: 'Fredoka', cursive, sans-serif;
      background: #FFF9E6;
      color: #1A535C;
      user-select: none;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    header {
      background: #ffffff;
      padding: 14px 20px;
      margin: 12px auto;
      max-width: 900px;
      width: calc(100% - 24px);
      border-radius: 32px;
      border: 4px solid #1A535C;
      box-shadow: 0 8px 0 0 #1A535C;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 12px;
      z-index: 50;
    }
    .header-left { display: flex; align-items: center; gap: 12px; }
    .mascot-btn {
      width: 54px; height: 54px; border-radius: 20px;
      background: #4ECDC4;
      border: 4px solid #45B7AF; font-size: 30px;
      box-shadow: 0 4px 0 0 #45B7AF;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: transform 0.1s;
    }
    .mascot-btn:active { transform: translateY(2px); box-shadow: none; }
    .title-area h1 { font-size: 20px; font-weight: 900; color: #1A535C; line-height: 1.1; text-transform: uppercase; }
    .title-area h1 span { color: #FF6B6B; }
    .title-area p { font-size: 11px; color: #1A535C; opacity: 0.8; font-weight: 700; text-transform: uppercase; }
    .star-counter {
      background: #FFE66D;
      color: #1A535C; font-weight: 900; font-size: 16px;
      padding: 8px 16px; border-radius: 20px; border: 3px solid #F1C40F;
      display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 0 0 #F1C40F;
    }
    nav {
      max-width: 900px; margin: 10px auto; width: 100%; padding: 0 12px;
      display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
    }
    @media (min-width: 640px) { nav { grid-template-columns: repeat(4, 1fr); } }
    .nav-btn {
      min-height: 84px; padding: 12px; border-radius: 24px; border: 4px solid #F0F0F0;
      background: #ffffff; cursor: pointer; box-shadow: 0 6px 0 0 #E0E0E0;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; transition: all 0.15s;
    }
    .nav-btn.active {
      background: #FFE66D; border-color: #F1C40F;
      transform: translateY(-2px); box-shadow: 0 8px 0 0 #F1C40F;
    }
    .nav-btn:active { transform: translateY(3px); box-shadow: none; }
    .nav-btn .icon { font-size: 32px; margin-bottom: 2px; }
    .nav-btn .title { font-size: 14px; font-weight: 900; color: #1A535C; line-height: 1.1; text-transform: uppercase; }
    .main-container { max-width: 900px; margin: 10px auto 30px; width: 100%; padding: 0 12px; flex: 1; }
    .card {
      background: #FFE66D; border-radius: 40px; border: 4px solid #F1C40F;
      box-shadow: 0 12px 0 0 #F1C40F; padding: 28px; text-align: center;
      position: relative; color: #1A535C;
    }
    .emoji-box {
      width: 150px; height: 150px; margin: 10px auto; border-radius: 36px;
      background: #ffffff; border: 4px dashed #F1C40F; display: flex;
      align-items: center; justify-content: center; font-size: 80px;
      cursor: pointer; transition: transform 0.15s; box-shadow: 0 4px 0 0 rgba(0,0,0,0.05);
    }
    .emoji-box:active { transform: scale(0.95); }
    .word-text { font-size: 46px; font-weight: 900; color: #1A535C; margin: 6px 0; text-transform: uppercase; }
    .syllables { display: flex; justify-content: center; gap: 8px; margin: 8px 0; }
    .syllable-btn {
      background: #ffffff; color: #1A535C; font-size: 24px; font-weight: 900;
      padding: 8px 20px; border-radius: 20px; border: 3px solid #F1C40F;
      box-shadow: 0 4px 0 0 #F1C40F; cursor: pointer; transition: all 0.1s;
      font-family: inherit; text-transform: uppercase;
    }
    .syllable-btn:hover { transform: scale(1.06); }
    .syllable-btn:active { transform: translateY(2px); box-shadow: none; background: #1A535C; color: white; border-color: #1A535C; }
    .chile-desc {
      background: rgba(255, 255, 255, 0.8); color: #1A535C; padding: 10px 16px; border-radius: 18px;
      font-size: 14px; font-weight: 700; border: 2px solid white; margin: 8px auto; max-width: 500px;
    }
    .btn-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 16px; }
    .btn {
      min-height: 52px; min-width: 80px; padding: 12px 22px; border-radius: 20px;
      font-size: 15px; font-weight: 900; border: none; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      gap: 8px; transition: transform 0.1s; text-transform: uppercase;
    }
    .btn:active { transform: translateY(2px); box-shadow: none !important; }
    .btn-green { background: #4ECDC4; color: white; border: 3px solid #45B7AF; box-shadow: 0 4px 0 0 #45B7AF; }
    .btn-blue { background: #1A535C; color: white; border: 3px solid #0e383e; box-shadow: 0 4px 0 0 #0e383e; }
    .btn-yellow { background: #FFE66D; color: #1A535C; border: 3px solid #F1C40F; box-shadow: 0 4px 0 0 #F1C40F; }
    .btn-rose { background: #f43f5e; color: white; border-bottom-color: #be123c; }
    .mic-giant-btn {
      width: 130px; height: 130px; border-radius: 50%;
      background: linear-gradient(135deg, #f43f5e, #fb7185);
      border: 6px solid #ffe4e6; color: white; font-size: 50px;
      cursor: pointer; margin: 20px auto; display: flex; flex-direction: column;
      align-items: center; justify-content: center; box-shadow: 0 10px 20px rgba(244,63,94,0.3);
      transition: all 0.2s;
    }
    .mic-giant-btn:active { transform: scale(0.92); }
    .mic-giant-btn.listening {
      background: #be123c; animation: pulseRing 1.2s infinite; border-color: #ffffff;
    }
    @keyframes pulseRing {
      0% { box-shadow: 0 0 0 0 rgba(244,63,94,0.7); }
      70% { box-shadow: 0 0 0 25px rgba(244,63,94,0); }
      100% { box-shadow: 0 0 0 0 rgba(244,63,94,0); }
    }
    .quiz-options { display: grid; grid-template-columns: repeat(1, 1fr); gap: 14px; margin: 20px 0; }
    @media (min-width: 600px) { .quiz-options { grid-template-columns: repeat(3, 1fr); } }
    .quiz-card {
      min-height: 150px; border-radius: 22px; border: 4px solid #bae6fd;
      background: #f8fafc; padding: 14px; cursor: pointer; display: flex;
      flex-direction: column; align-items: center; justify-content: center;
      transition: transform 0.2s;
    }
    .quiz-card:hover { transform: scale(1.04); }
    .quiz-card:active { transform: scale(0.96); }
    .quiz-card .q-emoji { font-size: 64px; }
    .quiz-card .q-word { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 4px; }
  </style>
</head>
<body>
  <header>
    <div class="header-left">
      <button class="mascot-btn" onclick="saludarRanita()">🐸</button>
      <div class="title-area">
        <h1>Habla y Juega <span>Chile</span></h1>
        <p>Lectoescritura infantil y articulación de la R 🇨🇱</p>
      </div>
    </div>
    <div class="star-counter">
      <span>⭐</span>
      <span id="starCount">0</span>
    </div>
  </header>

  <nav>
    <button class="nav-btn active" id="btnTab1" onclick="cambiarTab('aprende')">
      <span class="icon">🔤</span>
      <span class="title">Aprende</span>
    </button>
    <button class="nav-btn" id="btnTabVocales" onclick="cambiarTab('vocales')">
      <span class="icon">🅰️</span>
      <span class="title">Vocales</span>
    </button>
    <button class="nav-btn" id="btnTabSilabario" onclick="cambiarTab('silabario')">
      <span class="icon">📖</span>
      <span class="title">Silabario</span>
    </button>
    <button class="nav-btn" id="btnTab2" onclick="cambiarTab('reto')">
      <span class="icon">🐸</span>
      <span class="title">Reto R</span>
    </button>
    <button class="nav-btn" id="btnTab3" onclick="cambiarTab('repite')">
      <span class="icon">🎤</span>
      <span class="title">Repite</span>
    </button>
    <button class="nav-btn" id="btnTab4" onclick="cambiarTab('quiz')">
      <span class="icon">🏆</span>
      <span class="title">Quiz</span>
    </button>
  </nav>

  <main class="main-container">
    <!-- SECCIÓN 1: APRENDE JUGANDO -->
    <div id="seccionAprende" class="card">
      <div id="badgeCategoria" style="font-size:13px; font-weight:700; color:#78350f; background:#fef3c7; padding:4px 12px; border-radius:999px; display:inline-block; margin-bottom:8px;">Vocabulario Chileno</div>
      <div class="emoji-box" id="flashcardEmoji" onclick="reproducirActual()">🚗</div>
      <div class="word-text" id="flashcardPalabra">Auto</div>
      <div class="syllables" id="flashcardSilabas"></div>

      <!-- Oración destacada -->
      <div id="flashcardOracionBox" style="background:#fff9e6; border:2px solid #f1c40f; border-radius:18px; padding:10px 14px; margin:10px auto; max-width:500px; text-align:center;">
        <div style="font-size:11px; font-weight:800; text-transform:uppercase; color:#1a535c; margin-bottom:2px;">💬 Oración:</div>
        <div id="flashcardOracion" style="font-size:16px; font-weight:800; color:#1a535c;"></div>
      </div>

      <div class="chile-desc" id="flashcardDesc"></div>

      <div class="btn-row">
        <button class="btn btn-green" onclick="reproducirActual()">🔊 Escuchar</button>
        <button class="btn btn-blue" onclick="reproducirDespacio()">⏩ Despacito</button>
        <button class="btn" style="background:#ffe66d; color:#1a535c; border-bottom:4px solid #d4ac0d;" onclick="reproducirOracion()">📖 Escuchar oración</button>
        <button class="btn btn-yellow" onclick="ganarEstrella()">⭐ ¡Me la sé!</button>
      </div>

      <div class="btn-row" style="margin-top:24px; justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <button class="btn" style="background:#f1f5f9; color:#334155;" onclick="palabraAnterior()">⬅ Anterior</button>
        <button class="btn" style="background:#a29bfe; color:white; border-bottom:4px solid #6c5ce7;" onclick="palabraAlAzar()">🎲 Al azar</button>
        <button class="btn" style="background:#f59e0b; color:white;" onclick="palabraSiguiente()">Siguiente ➡</button>
      </div>
    </div>

    <!-- SECCIÓN VOCALES -->
    <div id="seccionVocales" class="card" style="display:none; border-color:#fca5a5;">
      <div style="font-size:14px; font-weight:700; color:#991b1b; margin-bottom:6px;">🅰️ Las 5 Vocales Mágicas</div>
      <div style="display:flex; justify-content:center; gap:8px; margin-bottom:14px;" id="vocalesPills"></div>
      <div class="emoji-box" id="vocalEmoji" onclick="reproducirVocalActual()">🚗</div>
      <div class="word-text" id="vocalPalabra">Auto</div>
      <div style="font-size:15px; font-weight:700; color:#b91c1c; margin-bottom:8px;" id="vocalBoca"></div>
      <div class="syllables" id="vocalSilabas"></div>
      <div style="background:#fff1f2; border:2px solid #fecdd3; border-radius:18px; padding:10px 14px; margin:10px auto; max-width:500px; text-align:center;">
        <div id="vocalOracion" style="font-size:15px; font-weight:800; color:#881337;"></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-green" onclick="reproducirVocalActual()">🔊 Escuchar Vocal</button>
        <button class="btn btn-blue" onclick="reproducirPalabraVocal()">🗣️ Decir Palabra</button>
        <button class="btn btn-yellow" onclick="reproducirVocalDespacio()">🐢 Despacito</button>
        <button class="btn btn-yellow" onclick="ganarEstrella()">⭐ ¡Me la sé!</button>
      </div>
    </div>

    <!-- SECCIÓN SILABARIO -->
    <div id="seccionSilabario" class="card" style="display:none; border-color:#5eead4;">
      <div style="font-size:14px; font-weight:700; color:#0f766e; margin-bottom:6px;">📖 El Silabario Interactivo</div>
      <div style="display:flex; overflow-x:auto; gap:6px; padding-bottom:8px; margin-bottom:12px;" id="silabarioLetras"></div>
      <h3 id="silabarioTitulo" style="font-size:24px; font-weight:900; color:#134e4a; margin-bottom:4px;">Letra M</h3>
      <p id="silabarioSonido" style="font-size:14px; font-weight:700; color:#115e59; margin-bottom:12px;"></p>
      <div class="syllables" id="silabarioBotones"></div>
      <div class="emoji-box" id="silabarioEmoji" onclick="reproducirPalabraSilabario()">👩</div>
      <div class="word-text" id="silabarioPalabra">Mamá</div>
      <div class="syllables" id="silabarioPalabraSilabas"></div>
      <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:18px; padding:10px 14px; margin:10px auto; max-width:500px; text-align:center;">
        <div id="silabarioOracion" style="font-size:15px; font-weight:800; color:#134e4a;"></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-green" onclick="reproducirPalabraSilabario()">🔊 Escuchar Palabra</button>
        <button class="btn btn-blue" onclick="reproducirSilabarioDespacio()">🐢 Despacito</button>
        <button class="btn btn-yellow" onclick="ganarEstrella()">⭐ ¡Lo logré!</button>
      </div>
    </div>

    <!-- SECCIÓN 2: EL RETO DE LA R -->
    <div id="seccionReto" class="card" style="display:none; border-color:#86efac;">
      <div style="font-size:14px; font-weight:700; color:#065f46; margin-bottom:6px;">🐸 Módulo Fonoaudiológico de la Letra R</div>
      <h2 id="praxiaTitulo" style="font-size:28px; font-weight:800; color:#064e3b;">El Conejito Alegre</h2>
      <div class="emoji-box" id="praxiaEmoji" style="background:#ecfdf5; border-color:#a7f3d0;" onclick="hablarPraxia()">🐰</div>
      <div id="praxiaDesc" style="background:#ecfdf5; border:2px solid #a7f3d0; padding:14px; border-radius:18px; font-size:17px; font-weight:700; color:#064e3b; margin:10px auto; max-width:500px;">
        Pon la punta de tu lengua en el techo de tu boca, detrás de los dientes, ¡como un conejito!
      </div>
      <div class="btn-row">
        <button class="btn btn-green" onclick="hablarPraxia()">🔊 Escuchar guía</button>
        <button class="btn btn-yellow" onclick="completarPraxia()">⭐ ¡Lo logré!</button>
      </div>
      <div class="btn-row" style="margin-top:20px; justify-content:space-between;">
        <button class="btn" style="background:#f1f5f9; color:#334155;" onclick="praxiaAnterior()">⬅ Anterior</button>
        <button class="btn" style="background:#10b981; color:white;" onclick="praxiaSiguiente()">Siguiente ejercicio ➡</button>
      </div>
    </div>

    <!-- SECCIÓN 3: TOCA Y REPITE -->
    <div id="seccionRepite" class="card" style="display:none; border-color:#fca5a5;">
      <div style="font-size:14px; font-weight:700; color:#9f1239; margin-bottom:6px;">🎤 Micrófono Mágico Infantil</div>
      <div class="emoji-box" id="repiteEmoji" style="background:#fff1f2; border-color:#fecdd3;" onclick="reproducirRepitePalabra()">🥑</div>
      <div class="word-text" id="repitePalabra" style="color:#881337;">Palta</div>
      <p style="font-size:15px; font-weight:600; color:#9f1239;">Escucha a la ranita, presiona el botón y dilo fuerte:</p>
      
      <button id="micBtn" class="mic-giant-btn" onclick="iniciarReconocimiento()">
        🎤
      </button>
      
      <div id="repiteFeedback" style="font-size:18px; font-weight:800; color:#881337; margin:8px 0; min-height:28px;"></div>
      
      <div class="btn-row">
        <button class="btn btn-yellow" onclick="ganarEstrellaMic()">⭐ ¡Lo dije con mi voz!</button>
        <button class="btn btn-rose" onclick="cambiarPalabraRepite()">🔄 Otra palabra</button>
      </div>
    </div>

    <!-- SECCIÓN 4: MINIJUEGO DE RECOMPENSAS -->
    <div id="seccionQuiz" class="card" style="display:none; border-color:#7dd3fc;">
      <div style="font-size:14px; font-weight:700; color:#0369a1; margin-bottom:6px;">🏆 Minijuego de Asociación</div>
      <button class="btn btn-blue" style="font-size:20px; padding:12px 24px; margin:8px auto;" onclick="reproducirPreguntaQuiz()">
        🔊 ¿Dónde está: "<span id="quizTargetWord">Choclo</span>"?
      </button>
      <div class="quiz-options" id="quizOptionsContainer"></div>
      <div id="quizFeedback" style="font-size:18px; font-weight:800; min-height:30px;"></div>
    </div>
  </main>

  <script>
    // DICCIONARIO COMPLETO CHILENO CON ORACIONES
    const DICCIONARIO = ${JSON.stringify(DICCIONARIO_CHILE.map(p => ({
      id: p.id,
      palabra: p.palabra,
      categoria: p.categoriaNombre,
      apoyoVisual: p.apoyoVisual,
      desc: p.descripcionChilena,
      silabas: p.silabas,
      oracion: p.oracion || obtenerOracionPalabra(p)
    })))};

    const PRAXIAS = [
      { id:'c1', titulo:'El Conejito Alegre', emoji:'🐰', desc:'Pon la punta de tu lengua en el techo de tu boca, detrás de los dientes, ¡como un conejito!' },
      { id:'c2', titulo:'El Caballito al Galope', emoji:'🐴', desc:'Haz sonar tu lengua contra el paladar como un caballito trotando: ¡cloc, cloc, cloc!' },
      { id:'c3', titulo:'El Auto de Carreras', emoji:'🏎️', desc:'Sopla con fuerza haciendo vibrar tus labios y lengua como el motor: ¡brrrrrrr!' },
      { id:'c4', titulo:'El Cepillito Mágico', emoji:'🪥', desc:'Pasa la puntita de tu lengua por todos los dientitos de arriba, despacito.' },
      { id:'c5', titulo:'La Lengua Bailarina', emoji:'💃', desc:'Saca la punta de la lengua y muévela de una comisura a la otra: ¡tic, tac, tic, tac!' }
    ];

    let indicePalabra = 0;
    let indicePraxia = 0;
    let estrellas = 0;
    let preguntaQuizActual = null;

    function hablarTexto(texto, vel = 0.90, callback) {
      if (!('speechSynthesis' in window)) { if (callback) callback(); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = 'es-419';
      u.rate = vel;
      u.pitch = 1.04; // Tono humano cálido y suave
      const voices = window.speechSynthesis.getVoices();
      const clean = s => (s || '').toLowerCase();
      const isHQ = v => clean(v.name).includes('natural') || clean(v.name).includes('neural') || clean(v.name).includes('google') || clean(v.name).includes('paulina') || clean(v.name).includes('monica');
            const isFemale = v => clean(v.name).includes('female') || clean(v.name).includes('mujer') || ['ana', 'carmen', 'dalia', 'elena', 'francisca', 'helena', 'isabel', 'laura', 'luciana', 'maria', 'monica', 'paloma', 'paulina', 'rocio', 'salma', 'salome', 'sabina', 'sofia', 'ximena'].some(name => clean(v.name).includes(name));
            const spanishVoices = voices.filter(x => x.lang.startsWith('es')).sort((a, b) => Number(isFemale(b)) - Number(isFemale(a)));
            const v = spanishVoices.find(x => (x.lang === 'es-CL' || clean(x.name).includes('chile')) && isHQ(x))
              || spanishVoices.find(x => x.lang === 'es-CL' || clean(x.name).includes('chile'))
              || spanishVoices.find(x => isHQ(x))
              || spanishVoices[0];
      if (v) u.voice = v;
      u.onend = () => { if (callback) callback(); };
      window.speechSynthesis.speak(u);
    }

    function fonetizarSilaba(s) {
      if (!s) return '';
      const sil = s.trim().toLowerCase();
      const mapa = {
        au: 'au',
        na: 'ná', ca: 'cá', fe: 'fé', al: 'ál', in: 'ín', co: 'có', cu: 'cú', ba: 'bá', be: 'bé',
        la: 'lá', li: 'lí', mo: 'mó', ne: 'né', ni: 'ní', no: 'nó', os: 'ós', pa: 'pá', po: 'pó',
        ra: 'rá', ru: 'rú', se: 'sé', si: 'sí', ta: 'tá', te: 'té', ti: 'tí', as: 'ás',
        at: 'át', he: 'e', ha: 'a', hi: 'i', ho: 'o', hu: 'u', da: 'dá', de: 'dé', di: 'dí', do: 'dó', du: 'dú', ga: 'gá',
        go: 'gó', gu: 'gú', ja: 'já', je: 'jé', ji: 'jí', jo: 'jó', ju: 'jú', ma: 'má', me: 'mé',
        mi: 'mí', mu: 'mú', pi: 'pí', pe: 'pé', pu: 'pú', sa: 'sá', so: 'só', su: 'sú', va: 'vá',
        ve: 'vé', vi: 'ví', vo: 'vó', vu: 'vú', ya: 'yá', ye: 'yé', yo: 'yó', yu: 'yú', za: 'zá',
        zo: 'zó', zu: 'zú'
      };
      if (mapa[sil]) return mapa[sil];
      if (sil === 're') return sil;
      if (/[áéíóú]/.test(sil)) return sil;
      if (/([aeo])([iu])/.test(sil)) return sil.replace(/([aeo])([iu])/, (_, v1, v2) => ({ a: 'á', e: 'é', o: 'ó' }[v1] || v1) + v2);
      if (/([iu])([aeo])/.test(sil)) return sil.replace(/([iu])([aeo])/, (_, v1, v2) => v1 + ({ a: 'á', e: 'é', o: 'ó' }[v2] || v2));
      if (/([iu])([iu])/.test(sil)) return sil.replace(/([iu])([iu])/, (_, v1, v2) => v1 + ({ i: 'í', u: 'ú' }[v2] || v2));
      const mapVocal = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
      for (let i = sil.length - 1; i >= 0; i--) {
        if (mapVocal[sil[i]]) {
          return sil.substring(0, i) + mapVocal[sil[i]] + sil.substring(i + 1);
        }
      }
      return sil;
    }

    function hablarSilaba(s) {
      hablarTexto(fonetizarSilaba(s), 0.82);
    }

    function saludarRanita() {
      hablarTexto('¡Hola amiguito! Soy Rocío la ranita chilena. ¡Vamos a hablar bacán!');
    }

    function actualizarEstrellasUI() {
      document.getElementById('starCount').innerText = estrellas;
    }

    function ganarEstrella() {
      estrellas++;
      actualizarEstrellasUI();
      if (window.confetti) window.confetti({ particleCount: 40, spread: 60 });
      hablarTexto('¡Seco! ¡Lo hiciste bacán!');
    }

    function cambiarTab(tab) {
      document.getElementById('btnTab1').classList.remove('active');
      const bVocales = document.getElementById('btnTabVocales');
      if (bVocales) bVocales.classList.remove('active');
      const bSilabario = document.getElementById('btnTabSilabario');
      if (bSilabario) bSilabario.classList.remove('active');
      document.getElementById('btnTab2').classList.remove('active');
      document.getElementById('btnTab3').classList.remove('active');
      document.getElementById('btnTab4').classList.remove('active');

      document.getElementById('seccionAprende').style.display = 'none';
      const sVocales = document.getElementById('seccionVocales');
      if (sVocales) sVocales.style.display = 'none';
      const sSilabario = document.getElementById('seccionSilabario');
      if (sSilabario) sSilabario.style.display = 'none';
      document.getElementById('seccionReto').style.display = 'none';
      document.getElementById('seccionRepite').style.display = 'none';
      document.getElementById('seccionQuiz').style.display = 'none';

      if (tab === 'aprende') {
        document.getElementById('btnTab1').classList.add('active');
        document.getElementById('seccionAprende').style.display = 'block';
        hablarTexto('¡Aprende Jugando! Toca las tarjetas.');
      } else if (tab === 'vocales') {
        if (bVocales) bVocales.classList.add('active');
        if (sVocales) sVocales.style.display = 'block';
        mostrarVocal();
        hablarTexto('¡Las Vocales! Toca las letras para escuchar cómo poner tu boquita.');
      } else if (tab === 'silabario') {
        if (bSilabario) bSilabario.classList.add('active');
        if (sSilabario) sSilabario.style.display = 'block';
        mostrarSilabario();
        hablarTexto('¡El Silabario! Toca las consonantes y sílabas.');
      } else if (tab === 'reto') {
        document.getElementById('btnTab2').classList.add('active');
        document.getElementById('seccionReto').style.display = 'block';
        hablarTexto('¡El Reto de la R! Practiquemos con la lengüita.');
      } else if (tab === 'repite') {
        document.getElementById('btnTab3').classList.add('active');
        document.getElementById('seccionRepite').style.display = 'block';
        hablarTexto('¡Toca y Repite! Háblale al micrófono.');
      } else if (tab === 'quiz') {
        document.getElementById('btnTab4').classList.add('active');
        document.getElementById('seccionQuiz').style.display = 'block';
        nuevoQuiz();
      }
    }

    // VOCALES
    const VOCALES = [
      { vocal: 'A', desc: 'Abre bien tu boquita como bostezando', boca: '😮 Boca abierta al máximo', palabra: 'Auto', emoji: '🚗', silabas: ['Au', 'to'], oracion: 'El auto rojo pasea rápido por la ciudad.' },
      { vocal: 'E', desc: 'Sonríe mostrando tus dientecitos', boca: '😁 Sonrisa con boca semiabierta', palabra: 'Espejo', emoji: '🪞', silabas: ['Es', 'pe', 'jo'], oracion: 'Me miro en el espejo y sonrío feliz.' },
      { vocal: 'I', desc: 'Sonríe estirando tus labios con los dientecitos juntitos', boca: '🧀 Dientes casi juntitos en sonrisa', palabra: 'Isla', emoji: '🏝️', silabas: ['Is', 'la'], oracion: 'La isla de Chiloé tiene casas de colores.' },
      { vocal: 'O', desc: 'Haz un redondel con tus labios en círculo', boca: '😲 Labios en forma de círculo', palabra: 'Oso', emoji: '🐻', silabas: ['O', 'so'], oracion: 'El oso regalón juega tranquilo en el bosque.' },
      { vocal: 'U', desc: 'Pon tus labios hacia afuera haciendo una trompita o besito', boca: '😙 Labios juntos hacia adelante', palabra: 'Uva', emoji: '🍇', silabas: ['U', 'va'], oracion: 'Como rica uva dulce y jugosa en el verano.' }
    ];
    let indiceVocal = 0;

    function mostrarVocal() {
      const v = VOCALES[indiceVocal];
      document.getElementById('vocalEmoji').innerText = v.emoji;
      document.getElementById('vocalPalabra').innerText = v.palabra;
      document.getElementById('vocalBoca').innerText = v.boca + ' — ' + v.desc;
      document.getElementById('vocalOracion').innerText = v.oracion;
      const pills = document.getElementById('vocalesPills');
      if (pills) {
        pills.innerHTML = VOCALES.map((item, idx) =>
          '<button class="syllable-btn' + (idx === indiceVocal ? ' active' : '') + '" onclick="seleccionarVocal(' + idx + ')" style="font-size:24px; font-weight:900; padding:10px 18px;">' + item.vocal + '</button>'
        ).join('');
      }
      const silabasEl = document.getElementById('vocalSilabas');
      if (silabasEl) {
        silabasEl.innerHTML = v.silabas.map(s => '<button class="syllable-btn" onclick="hablarSilaba(\\'' + s + '\\')">' + s + '</button>').join('');
      }
    }

    function seleccionarVocal(idx) {
      indiceVocal = idx;
      mostrarVocal();
      reproducirVocalActual();
    }

    function reproducirVocalActual() {
      const v = VOCALES[indiceVocal];
      hablarTexto('Vocal ' + v.vocal, 0.85, function() {
        setTimeout(function() {
          hablarTexto(v.desc, 0.88);
        }, 275);
      });
    }

    function reproducirPalabraVocal() {
      const v = VOCALES[indiceVocal];
      hablarTexto(v.palabra);
    }

    function reproducirVocalDespacio() {
      const v = VOCALES[indiceVocal];
      hablarTexto(v.silabas.map(s => fonetizarSilaba(s)).join(' ... '), 0.7);
    }

    // SILABARIO
    const SILABARIO = [
      { letra: 'M', nombre: 'Letra M', sonido: '¡Mmm! Como algo rico', silabas: ['ma', 'me', 'mi', 'mo', 'mu'], palabra: 'Mamá', emoji: '👩', silabasPalabra: ['Ma', 'má'], oracion: 'Mi mamá me da un abrazo grande y lleno de amor.' },
      { letra: 'P', nombre: 'Letra P', sonido: '¡P! Como burbujitas', silabas: ['pa', 'pe', 'pi', 'po', 'pu'], palabra: 'Palta', emoji: '🥑', silabasPalabra: ['Pal', 'ta'], oracion: 'Le pongo rica palta molida a mi marraqueta.' },
      { letra: 'L', nombre: 'Letra L', sonido: '¡L! Lengüita arriba cantando', silabas: ['la', 'le', 'li', 'lo', 'lu'], palabra: 'Luna', emoji: '🌙', silabasPalabra: ['Lu', 'na'], oracion: 'La luna redonda alumbra el cielo de noche.' },
      { letra: 'T', nombre: 'Letra T', sonido: '¡T! Toque de lengua', silabas: ['ta', 'te', 'ti', 'to', 'tu'], palabra: 'Taza', emoji: '☕', silabasPalabra: ['Ta', 'za'], oracion: 'Tomo leche calentita en mi taza regalona.' },
      { letra: 'S', nombre: 'Letra S', sonido: '¡S! Como la serpiente', silabas: ['sa', 'se', 'si', 'so', 'su'], palabra: 'Sol', emoji: '☀️', silabasPalabra: ['Sol'], oracion: 'El sol brillante da luz y rico calorcito.' },
      { letra: 'D', nombre: 'Letra D', sonido: '¡D! Campanita ding-dong', silabas: ['da', 'de', 'di', 'do', 'du'], palabra: 'Diente', emoji: '🦷', silabasPalabra: ['Dien', 'te'], oracion: 'Me lavo los dientes con cepillo y pasta.' },
      { letra: 'N', nombre: 'Letra N', sonido: '¡N! Aire por la nariz', silabas: ['na', 'ne', 'ni', 'no', 'nu'], palabra: 'Nido', emoji: '🪺', silabasPalabra: ['Ni', 'do'], oracion: 'El pajarito cuida sus huevitos en el nido.' },
      { letra: 'C', nombre: 'Letra C', sonido: '¡C! Chasquido atrás', silabas: ['ca', 'ce', 'ci', 'co', 'cu'], palabra: 'Caracol', emoji: '🐌', silabasPalabra: ['Ca', 'ra', 'col'], oracion: 'El caracol saca sus cachitos al sol.' },
      { letra: 'B', nombre: 'Letra B', sonido: '¡B! Labios suaves', silabas: ['ba', 'be', 'bi', 'bo', 'bu'], palabra: 'Barco', emoji: '⛵', silabasPalabra: ['Bar', 'co'], oracion: 'El barco navega por el mar azul.' },
      { letra: 'V', nombre: 'Letra V', sonido: '¡V! Viento suave', silabas: ['va', 've', 'vi', 'vo', 'vu'], palabra: 'Vaca', emoji: '🐮', silabasPalabra: ['Va', 'ca'], oracion: 'La vaca come pasto verde y nos da rica leche.' },
      { letra: 'F', nombre: 'Letra F', sonido: '¡F! Soplas la velita fff', silabas: ['fa', 'fe', 'fi', 'fo', 'fu'], palabra: 'Frutilla', emoji: '🍓', silabasPalabra: ['Fru', 'ti', 'lla'], oracion: 'Comemos frutilla fresca y dulce con crema.' },
      { letra: 'G', nombre: 'Letra G', sonido: '¡G! Gárgaras suaves', silabas: ['ga', 'ge', 'gi', 'go', 'gu'], palabra: 'Guanaco', emoji: '🦙', silabasPalabra: ['Gua', 'na', 'co'], oracion: 'El guanaco corre veloz por las llanuras.' },
      { letra: 'J', nombre: 'Letra J', sonido: '¡J! Risita pícara jeje', silabas: ['ja', 'je', 'ji', 'jo', 'ju'], palabra: 'Jirafa', emoji: '🦒', silabasPalabra: ['Ji', 'ra', 'fa'], oracion: 'La jirafa alta come hojas de los árboles.' },
      { letra: 'R', nombre: 'Letra R (Suave)', sonido: '¡R suave! Como corazón', silabas: ['ra', 're', 'ri', 'ro', 'ru'], palabra: 'Pera', emoji: '🍐', silabasPalabra: ['Pe', 'ra'], oracion: 'La pera verde es jugosa y muy dulce.' },
      { letra: 'RR', nombre: 'Letra RR', sonido: '¡B! Motor veloz Brruum', silabas: ['rra', 'rre', 'rri', 'rro', 'rru'], palabra: 'Perro', emoji: '🐶', silabasPalabra: ['Pe', 'rro'], oracion: 'El perrito mueve la colita contento.' },
      { letra: 'CH', nombre: 'Dígrafo CH', sonido: '¡Ch! Trencito a vapor chucu chucu', silabas: ['cha', 'che', 'chi', 'cho', 'chu'], palabra: 'Choclo', emoji: '🌽', silabasPalabra: ['Cho', 'clo'], oracion: 'Comemos rico choclo dulce con mantequilla.' },
      { letra: 'LL', nombre: 'Dígrafo LL', sonido: '¡Ll! Gotitas de lluvia', silabas: ['lla', 'lle', 'lli', 'llo', 'llu'], palabra: 'Llama', emoji: '🦙', silabasPalabra: ['Lla', 'ma'], oracion: 'La llama camina por el altiplano chileno.' },
      { letra: 'Ñ', nombre: 'Letra Ñ', sonido: '¡Ñ! Delicioso ñam ñam', silabas: ['ña', 'ñe', 'ñi', 'ño', 'ñu'], palabra: 'Ñandú', emoji: '🦤', silabasPalabra: ['Ñan', 'dú'], oracion: 'El ñandú corre muy rápido por la Patagonia.' }
    ];
    let indiceSilabario = 0;

    function mostrarSilabario() {
      const item = SILABARIO[indiceSilabario];
      document.getElementById('silabarioTitulo').innerText = item.nombre;
      document.getElementById('silabarioSonido').innerText = item.sonido;
      document.getElementById('silabarioEmoji').innerText = item.emoji;
      document.getElementById('silabarioPalabra').innerText = item.palabra;
      document.getElementById('silabarioOracion').innerText = item.oracion;
      const letrasEl = document.getElementById('silabarioLetras');
      if (letrasEl) {
        letrasEl.innerHTML = SILABARIO.map((l, idx) =>
          '<button class="syllable-btn' + (idx === indiceSilabario ? ' active' : '') + '" onclick="seleccionarLetraSilabario(' + idx + ')" style="min-width:44px; padding:6px 12px; font-weight:900;">' + l.letra + '</button>'
        ).join('');
      }
      const botonesEl = document.getElementById('silabarioBotones');
      if (botonesEl) {
        botonesEl.innerHTML = item.silabas.map(s =>
          '<button class="syllable-btn" onclick="hablarSilaba(\\'' + s + '\\')" style="font-size:20px; font-weight:800; text-transform:capitalize;">' + s + '</button>'
        ).join('');
      }
      const silabasPEl = document.getElementById('silabarioPalabraSilabas');
      if (silabasPEl) {
        silabasPEl.innerHTML = item.silabasPalabra.map(s =>
          '<button class="syllable-btn" onclick="hablarSilaba(\\'' + s + '\\')">' + s + '</button>'
        ).join('');
      }
    }

    function seleccionarLetraSilabario(idx) {
      indiceSilabario = idx;
      mostrarSilabario();
      const item = SILABARIO[idx];
      hablarTexto(item.nombre + '. ' + item.sonido);
    }

    function reproducirPalabraSilabario() {
      const item = SILABARIO[indiceSilabario];
      hablarTexto(item.palabra);
    }

    function reproducirSilabarioDespacio() {
      const item = SILABARIO[indiceSilabario];
      hablarTexto(item.silabasPalabra.map(s => fonetizarSilaba(s)).join(' ... '), 0.7);
    }

    // FLASHCARDS
    function mostrarPalabraActual() {
      const p = DICCIONARIO[indicePalabra];
      document.getElementById('flashcardEmoji').innerText = p.apoyoVisual;
      document.getElementById('flashcardPalabra').innerText = p.palabra;
      document.getElementById('badgeCategoria').innerText = p.categoria;
      document.getElementById('flashcardDesc').innerText = p.desc;
      const oracionEl = document.getElementById('flashcardOracion');
      if (oracionEl) {
        oracionEl.innerText = p.oracion || p.desc;
      }
      const sContainer = document.getElementById('flashcardSilabas');
      sContainer.innerHTML = p.silabas.map(s => '<button class="syllable-btn" onclick="hablarSilaba(\\'' + s + '\\')" title="Toca para escuchar">' + s + '</button>').join('');
    }

    function reproducirActual() {
      const p = DICCIONARIO[indicePalabra];
      hablarTexto(p.palabra);
    }

    function reproducirOracion() {
      const p = DICCIONARIO[indicePalabra];
      hablarTexto(p.oracion || p.desc, 0.86);
    }

    function reproducirDespacio() {
      const p = DICCIONARIO[indicePalabra];
      const silabasFonetizadas = p.silabas.map(s => fonetizarSilaba(s)).join(' ... ');
      hablarTexto(silabasFonetizadas, 0.7);
    }

    function palabraSiguiente() {
      indicePalabra = (indicePalabra + 1) % DICCIONARIO.length;
      mostrarPalabraActual();
      reproducirActual();
    }

    function palabraAnterior() {
      indicePalabra = (indicePalabra - 1 + DICCIONARIO.length) % DICCIONARIO.length;
      mostrarPalabraActual();
      reproducirActual();
    }

    function palabraAlAzar() {
      if (DICCIONARIO.length > 1) {
        let nuevo = indicePalabra;
        while (nuevo === indicePalabra) {
          nuevo = Math.floor(Math.random() * DICCIONARIO.length);
        }
        indicePalabra = nuevo;
      }
      mostrarPalabraActual();
      reproducirActual();
    }

    // RETO DE LA R
    function mostrarPraxiaActual() {
      const px = PRAXIAS[indicePraxia];
      document.getElementById('praxiaTitulo').innerText = px.titulo;
      document.getElementById('praxiaEmoji').innerText = px.emoji;
      document.getElementById('praxiaDesc').innerText = px.desc;
    }
    function hablarPraxia() {
      const px = PRAXIAS[indicePraxia];
      hablarTexto(px.titulo + '. ' + px.desc);
    }
    function completarPraxia() {
      estrellas++;
      actualizarEstrellasUI();
      if (window.confetti) window.confetti({ particleCount: 45, spread: 60 });
      hablarTexto('¡Súper bien! ¡Qué lengüita más ágil y fuerte!');
      setTimeout(() => {
        praxiaSiguiente();
      }, 1200);
    }
    function praxiaSiguiente() {
      indicePraxia = (indicePraxia + 1) % PRAXIAS.length;
      mostrarPraxiaActual();
      hablarPraxia();
    }
    function praxiaAnterior() {
      indicePraxia = (indicePraxia - 1 + PRAXIAS.length) % PRAXIAS.length;
      mostrarPraxiaActual();
      hablarPraxia();
    }

    // TOCA Y REPITE
    let repiteIndex = 14; // Palta por defecto
    function mostrarRepite() {
      const p = DICCIONARIO[repiteIndex];
      document.getElementById('repiteEmoji').innerText = p.apoyoVisual;
      document.getElementById('repitePalabra').innerText = p.palabra;
      document.getElementById('repiteFeedback').innerText = '';
    }
    function reproducirRepitePalabra() {
      hablarTexto('Repite conmigo: ' + DICCIONARIO[repiteIndex].palabra);
    }
    function cambiarPalabraRepite() {
      repiteIndex = Math.floor(Math.random() * DICCIONARIO.length);
      mostrarRepite();
      reproducirRepitePalabra();
    }
    function ganarEstrellaMic() {
      ganarEstrella();
      document.getElementById('repiteFeedback').innerText = '¡Seco! ¡Te escuché clarito!';
    }

    function iniciarReconocimiento() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const micBtn = document.getElementById('micBtn');
      const fb = document.getElementById('repiteFeedback');

      if (!SpeechRec) {
        fb.innerText = 'Presiona "¡Lo dije con mi voz!" para validar.';
        return;
      }

      const rec = new SpeechRec();
      rec.lang = 'es-CL';
      rec.start();
      micBtn.classList.add('listening');
      fb.innerText = '🎤 Escuchando... ¡habla ahora!';

      rec.onresult = (e) => {
        micBtn.classList.remove('listening');
        const text = e.results[0][0].transcript.toLowerCase();
        const target = DICCIONARIO[repiteIndex].palabra.toLowerCase();
        if (text.includes(target) || target.includes(text)) {
          ganarEstrella();
          fb.innerText = '¡Bacán! Dijiste: "' + text + '" ⭐';
        } else {
          fb.innerText = 'Escuché: "' + text + '". ¡Inténtalo con más fuerza!';
          hablarTexto('Casi casi, inténtalo de nuevo');
        }
      };

      rec.onerror = () => {
        micBtn.classList.remove('listening');
        fb.innerText = 'No pude escucharte bien. ¡Toca de nuevo!';
      };

      rec.onend = () => {
        micBtn.classList.remove('listening');
      };
    }

    // QUIZ
    function nuevoQuiz() {
      const target = DICCIONARIO[Math.floor(Math.random() * DICCIONARIO.length)];
      const distractores = [];
      while(distractores.length < 2) {
        const d = DICCIONARIO[Math.floor(Math.random() * DICCIONARIO.length)];
        if (d.id !== target.id && !distractores.some(x => x.id === d.id)) distractores.push(d);
      }
      const opciones = [target, ...distractores].sort(() => Math.random() - 0.5);
      preguntaQuizActual = target;

      document.getElementById('quizTargetWord').innerText = target.palabra;
      document.getElementById('quizFeedback').innerText = '';
      
      const container = document.getElementById('quizOptionsContainer');
      container.innerHTML = opciones.map(op => \`
        <div class="quiz-card" onclick="verificarQuiz('\${op.id}')">
          <span class="q-emoji">\${op.apoyoVisual}</span>
          <span class="q-word">\${op.palabra}</span>
        </div>
      \`).join('');

      hablarTexto('¿Dónde está: ' + target.palabra + '?');
    }

    function reproducirPreguntaQuiz() {
      if (preguntaQuizActual) hablarTexto('¿Dónde está: ' + preguntaQuizActual.palabra + '?');
    }

    function verificarQuiz(id) {
      const fb = document.getElementById('quizFeedback');
      if (id === preguntaQuizActual.id) {
        ganarEstrella();
        fb.innerHTML = '<span style="color:#059669;">¡Súper bacán! ¡Acertaste! ⭐⭐⭐</span>';
        setTimeout(nuevoQuiz, 2200);
      } else {
        fb.innerHTML = '<span style="color:#d97706;">¡Casi casi! Intenta con otra opción.</span>';
        hablarTexto('Intenta otra vez');
      }
    }

    // INICIALIZAR
    window.addEventListener('DOMContentLoaded', () => {
      mostrarPalabraActual();
      mostrarPraxiaActual();
      mostrarRepite();
    });
  </script>
</body>
</html>`;
}
