export interface VocalInfo {
  vocal: string; // 'A', 'E', 'I', 'O', 'U'
  vocalMinuscula: string;
  nombre: string;
  sonidoDesc: string;
  formaBoca: string; // Instrucción fonoaudiológica de labios
  gestoEmoji: string;
  colorBg: string;
  colorBorder: string;
  colorTexto: string;
  colorBadge: string;
  palabraPrincipal: {
    palabra: string;
    emoji: string;
    silabas: string[];
    oracion: string;
    descripcion: string;
  };
  ejemplosExtra: Array<{
    palabra: string;
    emoji: string;
    silabas: string[];
  }>;
}

export const VOCALES_DATA: VocalInfo[] = [
  {
    vocal: 'A',
    vocalMinuscula: 'a',
    nombre: 'Vocal A',
    sonidoDesc: 'Abre bien tu boquita como bostezando.',
    formaBoca: 'Boca abierta al máximo, lengua relajada abajo tocando los dientecitos.',
    gestoEmoji: '😮',
    colorBg: 'bg-rose-100',
    colorBorder: 'border-rose-400',
    colorTexto: 'text-rose-900',
    colorBadge: 'bg-rose-500',
    palabraPrincipal: {
      palabra: 'Auto',
      emoji: '🚗',
      silabas: ['Au', 'to'],
      oracion: 'El auto rojo pasea rápido por la ciudad.',
      descripcion: 'Medio de transporte con cuatro ruedas que usamos para viajar.'
    },
    ejemplosExtra: [
      { palabra: 'Añañuca', emoji: '🌺', silabas: ['A', 'ña', 'ñu', 'ca'] },
      { palabra: 'Árbol', emoji: '🌳', silabas: ['Ár', 'bol'] },
      { palabra: 'Avión', emoji: '✈️', silabas: ['A', 'vión'] },
      { palabra: 'Agua', emoji: '💧', silabas: ['A', 'gua'] }
    ]
  },
  {
    vocal: 'E',
    vocalMinuscula: 'e',
    nombre: 'Vocal E',
    sonidoDesc: 'Sonríe mostrando tus dientecitos.',
    formaBoca: 'Boca semiabierta, comisuras hacia los lados en una linda sonrisa.',
    gestoEmoji: '😁',
    colorBg: 'bg-emerald-100',
    colorBorder: 'border-emerald-400',
    colorTexto: 'text-emerald-900',
    colorBadge: 'bg-emerald-500',
    palabraPrincipal: {
      palabra: 'Espejo',
      emoji: '🪞',
      silabas: ['Es', 'pe', 'jo'],
      oracion: 'Me miro en el espejo y sonrío muy feliz.',
      descripcion: 'Cristal brillante donde podemos ver reflejada nuestra carita.'
    },
    ejemplosExtra: [
      { palabra: 'Estufa', emoji: '🪵', silabas: ['Es', 'tu', 'fa'] },
      { palabra: 'Estrella', emoji: '⭐', silabas: ['Es', 'tre', 'lla'] },
      { palabra: 'Elefante', emoji: '🐘', silabas: ['E', 'le', 'fan', 'te'] },
      { palabra: 'Escalera', emoji: '🪜', silabas: ['Es', 'ca', 'le', 'ra'] }
    ]
  },
  {
    vocal: 'I',
    vocalMinuscula: 'i',
    nombre: 'Vocal I',
    sonidoDesc: 'Sonríe estirando tus labios con los dientecitos juntitos.',
    formaBoca: 'Labios estirados como diciendo whisky, dientes casi juntitos.',
    gestoEmoji: '🧀',
    colorBg: 'bg-sky-100',
    colorBorder: 'border-sky-400',
    colorTexto: 'text-sky-900',
    colorBadge: 'bg-sky-500',
    palabraPrincipal: {
      palabra: 'Isla',
      emoji: '🏝️',
      silabas: ['Is', 'la'],
      oracion: 'La isla de Chiloé tiene casas de colores sobre el agua.',
      descripcion: 'Tierra rodeada de agua de mar con barquitos y gaviotas.'
    },
    ejemplosExtra: [
      { palabra: 'Iguana', emoji: '🦎', silabas: ['I', 'gua', 'na'] },
      { palabra: 'Iglú', emoji: '🧊', silabas: ['I', 'glú'] },
      { palabra: 'Imán', emoji: '🧲', silabas: ['I', 'mán'] },
      { palabra: 'Invierno', emoji: '❄️', silabas: ['In', 'vier', 'no'] }
    ]
  },
  {
    vocal: 'O',
    vocalMinuscula: 'o',
    nombre: 'Vocal O',
    sonidoDesc: 'Haz un redondel con tus labios en círculo.',
    formaBoca: 'Labios redonditos en forma de círculo como sorprendido.',
    gestoEmoji: '😲',
    colorBg: 'bg-amber-100',
    colorBorder: 'border-amber-400',
    colorTexto: 'text-amber-900',
    colorBadge: 'bg-amber-500',
    palabraPrincipal: {
      palabra: 'Oso',
      emoji: '🐻',
      silabas: ['O', 'so'],
      oracion: 'El oso regalón juega tranquilo entre los árboles del bosque.',
      descripcion: 'Animalito grande, peludo y dormilón que busca rica miel.'
    },
    ejemplosExtra: [
      { palabra: 'Olla', emoji: '🍲', silabas: ['O', 'lla'] },
      { palabra: 'Ojo', emoji: '👁️', silabas: ['O', 'jo'] },
      { palabra: 'Oruga', emoji: '🐛', silabas: ['O', 'ru', 'ga'] },
      { palabra: 'Oveja', emoji: '🐑', silabas: ['O', 've', 'ja'] }
    ]
  },
  {
    vocal: 'U',
    vocalMinuscula: 'u',
    nombre: 'Vocal U',
    sonidoDesc: 'Pon tus labios hacia afuera haciendo una trompita o besito.',
    formaBoca: 'Labios bien juntos proyectados hacia adelante en trompita.',
    gestoEmoji: '😙',
    colorBg: 'bg-purple-100',
    colorBorder: 'border-purple-400',
    colorTexto: 'text-purple-900',
    colorBadge: 'bg-purple-500',
    palabraPrincipal: {
      palabra: 'Uva',
      emoji: '🍇',
      silabas: ['U', 'va'],
      oracion: 'Como racimos de rica uva dulce y jugosa en el verano.',
      descripcion: 'Fruta redondita y morada que crece en los valles de Chile.'
    },
    ejemplosExtra: [
      { palabra: 'Uno', emoji: '☝️', silabas: ['U', 'no'] },
      { palabra: 'Uña', emoji: '💅', silabas: ['U', 'ña'] },
      { palabra: 'Unicornio', emoji: '🦄', silabas: ['U', 'ni', 'cor', 'nio'] },
      { palabra: 'Universo', emoji: '🌌', silabas: ['U', 'ni', 'ver', 'so'] }
    ]
  }
];
