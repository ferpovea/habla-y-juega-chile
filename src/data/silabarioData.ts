export interface SilabaItem {
  silaba: string; // ej: 'ma', 'me', 'mi', 'mo', 'mu'
  ejemploPalabra: string; // ej: 'Mano'
  emoji: string; // ej: '✋'
}

export interface LetraSilabario {
  id: string;
  letra: string; // 'M', 'P', etc.
  minuscula: string; // 'm', 'p'
  nombre: string; // 'Letra M'
  sonidoOnomatopeya: string; // 'Mmm... como algo rico'
  articulacionTip: string; // Instrucción para labios o lengua
  colorBg: string;
  colorBorder: string;
  colorText: string;
  silabas: SilabaItem[];
  palabraEjemplo: {
    palabra: string;
    emoji: string;
    silabas: string[];
    oracion: string;
    descripcion: string;
  };
}

export const SILABARIO_DATA: LetraSilabario[] = [
  {
    id: 'm',
    letra: 'M',
    minuscula: 'm',
    nombre: 'Letra M',
    sonidoOnomatopeya: '¡M! Como cuando saboreas un rico helado.',
    articulacionTip: 'Junta tus dos labios suavemente y saca el aire por la nariz sin abrir la boca.',
    colorBg: 'bg-amber-100',
    colorBorder: 'border-amber-400',
    colorText: 'text-amber-900',
    palabraEjemplo: {
      palabra: 'Mamá',
      emoji: '👩',
      silabas: ['Ma', 'má'],
      oracion: 'Mi mamá me da un abrazo grande y lleno de amor.',
      descripcion: 'La persona cariñosa que nos cuida todos los días.'
    },
    silabas: [
      { silaba: 'ma', ejemploPalabra: 'Mano', emoji: '✋' },
      { silaba: 'me', ejemploPalabra: 'Mesa', emoji: '🪑' },
      { silaba: 'mi', ejemploPalabra: 'Miel', emoji: '🍯' },
      { silaba: 'mo', ejemploPalabra: 'Mono', emoji: '🐵' },
      { silaba: 'mu', ejemploPalabra: 'Muñeca', emoji: '🪆' }
    ]
  },
  {
    id: 'p',
    letra: 'P',
    minuscula: 'p',
    nombre: 'Letra P',
    sonidoOnomatopeya: '¡P! Como cuando explota una burbuja o canchita de maíz.',
    articulacionTip: 'Junta los labios con fuerza, acumula aire y suéltalo de golpe como una explosión suave.',
    colorBg: 'bg-emerald-100',
    colorBorder: 'border-emerald-400',
    colorText: 'text-emerald-900',
    palabraEjemplo: {
      palabra: 'Palta',
      emoji: '🥑',
      silabas: ['Pal', 'ta'],
      oracion: 'Le pongo rica palta molida a mi marraqueta del desayuno.',
      descripcion: 'Fruta cremosa y verde típica de Chile que comemos con pan.'
    },
    silabas: [
      { silaba: 'pa', ejemploPalabra: 'Pato', emoji: '🦆' },
      { silaba: 'pe', ejemploPalabra: 'Pelota', emoji: '⚽' },
      { silaba: 'pi', ejemploPalabra: 'Pino', emoji: '🌲' },
      { silaba: 'po', ejemploPalabra: 'Polera', emoji: '👕' },
      { silaba: 'pu', ejemploPalabra: 'Puerta', emoji: '🚪' }
    ]
  },
  {
    id: 'l',
    letra: 'L',
    minuscula: 'l',
    nombre: 'Letra L',
    sonidoOnomatopeya: '¡L! Lengüita arriba cantando la-la-la.',
    articulacionTip: 'Sube la punta de tu lengua y apóyala detrás de los dientes de arriba.',
    colorBg: 'bg-sky-100',
    colorBorder: 'border-sky-400',
    colorText: 'text-sky-900',
    palabraEjemplo: {
      palabra: 'Luna',
      emoji: '🌙',
      silabas: ['Lu', 'na'],
      oracion: 'La luna redonda alumbra el cielo oscuro de la noche.',
      descripcion: 'Luz brillante que acompaña a las estrellas mientras dormimos.'
    },
    silabas: [
      { silaba: 'la', ejemploPalabra: 'Lápiz', emoji: '✏️' },
      { silaba: 'le', ejemploPalabra: 'León', emoji: '🦁' },
      { silaba: 'li', ejemploPalabra: 'Limón', emoji: '🍋' },
      { silaba: 'lo', ejemploPalabra: 'Loro', emoji: '🦜' },
      { silaba: 'lu', ejemploPalabra: 'Luna', emoji: '🌙' }
    ]
  },
  {
    id: 't',
    letra: 'T',
    minuscula: 't',
    nombre: 'Letra T',
    sonidoOnomatopeya: '¡Tic-tac, tic-tac! Como el sonido del reloj.',
    articulacionTip: 'Pon la punta de la lengua entre los dientes y sácala con un golpecito rápido.',
    colorBg: 'bg-purple-100',
    colorBorder: 'border-purple-400',
    colorText: 'text-purple-900',
    palabraEjemplo: {
      palabra: 'Taza',
      emoji: '☕',
      silabas: ['Ta', 'za'],
      oracion: 'Tomo mi leche calentita en mi taza regalona.',
      descripcion: 'Recipiente con orejita para tomar líquidos ricos.'
    },
    silabas: [
      { silaba: 'ta', ejemploPalabra: 'Tambor', emoji: '🥁' },
      { silaba: 'te', ejemploPalabra: 'Tenedor', emoji: '🍴' },
      { silaba: 'ti', ejemploPalabra: 'Tigre', emoji: '🐯' },
      { silaba: 'to', ejemploPalabra: 'Tomate', emoji: '🍅' },
      { silaba: 'tu', ejemploPalabra: 'Tucán', emoji: '🦜' }
    ]
  },
  {
    id: 's',
    letra: 'S',
    minuscula: 's',
    nombre: 'Letra S',
    sonidoOnomatopeya: '¡S! Como el siseo suave de la serpiente.',
    articulacionTip: 'Dientes juntos, sonríe y sopla el aire por el centro de la boca.',
    colorBg: 'bg-rose-100',
    colorBorder: 'border-rose-400',
    colorText: 'text-rose-900',
    palabraEjemplo: {
      palabra: 'Sol',
      emoji: '☀️',
      silabas: ['Sol'],
      oracion: 'El sol brillante da luz y rico calorcito a la tierra.',
      descripcion: 'Estrella dorada y gigante que alegra las mañanas.'
    },
    silabas: [
      { silaba: 'sa', ejemploPalabra: 'Sapo', emoji: '🐸' },
      { silaba: 'se', ejemploPalabra: 'Serpiente', emoji: '🐍' },
      { silaba: 'si', ejemploPalabra: 'Silla', emoji: '🪑' },
      { silaba: 'so', ejemploPalabra: 'Sopa', emoji: '🥣' },
      { silaba: 'su', ejemploPalabra: 'Submarino', emoji: '🚢' }
    ]
  },
  {
    id: 'd',
    letra: 'D',
    minuscula: 'd',
    nombre: 'Letra D',
    sonidoOnomatopeya: '¡D! Campanita ding-dong.',
    articulacionTip: 'Apoya suavemente la lengua entre los dientecitos superiores y hazla vibrar con voz.',
    colorBg: 'bg-orange-100',
    colorBorder: 'border-orange-400',
    colorText: 'text-orange-900',
    palabraEjemplo: {
      palabra: 'Diente',
      emoji: '🦷',
      silabas: ['Dien', 'te'],
      oracion: 'Me lavo los dientes con cepillo y pasta todos los días.',
      descripcion: 'Piezas blancas en nuestra boca que nos ayudan a masticar y sonreír.'
    },
    silabas: [
      { silaba: 'da', ejemploPalabra: 'Dado', emoji: '🎲' },
      { silaba: 'de', ejemploPalabra: 'Dedo', emoji: '👆' },
      { silaba: 'di', ejemploPalabra: 'Dinosaurio', emoji: '🦖' },
      { silaba: 'do', ejemploPalabra: 'Delfín', emoji: '🐬' },
      { silaba: 'du', ejemploPalabra: 'Dulce', emoji: '🍬' }
    ]
  },
  {
    id: 'n',
    letra: 'N',
    minuscula: 'n',
    nombre: 'Letra N',
    sonidoOnomatopeya: '¡N! Como cuando imitamos el motor de un barquito.',
    articulacionTip: 'Lengua pegada arriba en el paladar y el aire sale suavemente por la nariz.',
    colorBg: 'bg-teal-100',
    colorBorder: 'border-teal-400',
    colorText: 'text-teal-900',
    palabraEjemplo: {
      palabra: 'Nido',
      emoji: '🪺',
      silabas: ['Ni', 'do'],
      oracion: 'El pajarito cuida sus pequeños huevitos en el nido del árbol.',
      descripcion: 'Casita hecha de ramitas donde los pajaritos abrigan a sus crías.'
    },
    silabas: [
      { silaba: 'na', ejemploPalabra: 'Naranja', emoji: '🍊' },
      { silaba: 'ne', ejemploPalabra: 'Nieve', emoji: '❄️' },
      { silaba: 'ni', ejemploPalabra: 'Nido', emoji: '🪺' },
      { silaba: 'no', ejemploPalabra: 'Noche', emoji: '🌃' },
      { silaba: 'nu', ejemploPalabra: 'Nube', emoji: '☁️' }
    ]
  },
  {
    id: 'c',
    letra: 'C',
    minuscula: 'c',
    nombre: 'Letra C',
    sonidoOnomatopeya: '¡C! Chasquido atrás en la garganta.',
    articulacionTip: 'La parte de atrás de la lengua choca contra el paladar blando para Ca, Co, Cu.',
    colorBg: 'bg-yellow-100',
    colorBorder: 'border-yellow-400',
    colorText: 'text-yellow-900',
    palabraEjemplo: {
      palabra: 'Caracol',
      emoji: '🐌',
      silabas: ['Ca', 'ra', 'col'],
      oracion: 'El caracol saca sus cachitos al sol en el jardín.',
      descripcion: 'Amiguito de concha redonda que camina lento sobre las hojas.'
    },
    silabas: [
      { silaba: 'ca', ejemploPalabra: 'Casa', emoji: '🏠' },
      { silaba: 'ce', ejemploPalabra: 'Cebra', emoji: '🦓' },
      { silaba: 'ci', ejemploPalabra: 'Cielo', emoji: '🌌' },
      { silaba: 'co', ejemploPalabra: 'Conejo', emoji: '🐰' },
      { silaba: 'cu', ejemploPalabra: 'Cuchara', emoji: '🥄' }
    ]
  },
  {
    id: 'b',
    letra: 'B',
    minuscula: 'b',
    nombre: 'Letra B',
    sonidoOnomatopeya: '¡B! Como burbujitas bajo el agua.',
    articulacionTip: 'Une ambos labios con suavidad y déjalos abrirse con el sonido de tu voz.',
    colorBg: 'bg-blue-100',
    colorBorder: 'border-blue-400',
    colorText: 'text-blue-900',
    palabraEjemplo: {
      palabra: 'Barco',
      emoji: '⛵',
      silabas: ['Bar', 'co'],
      oracion: 'El barco navega por el mar azul hacia el puerto de Valparaíso.',
      descripcion: 'Transporte marítimo con velas que flota sobre las olas.'
    },
    silabas: [
      { silaba: 'ba', ejemploPalabra: 'Ballena', emoji: '🐋' },
      { silaba: 'be', ejemploPalabra: 'Bebé', emoji: '👶' },
      { silaba: 'bi', ejemploPalabra: 'Bicicleta', emoji: '🚲' },
      { silaba: 'bo', ejemploPalabra: 'Botella', emoji: '🍼' },
      { silaba: 'bu', ejemploPalabra: 'Búho', emoji: '🦉' }
    ]
  },
  {
    id: 'v',
    letra: 'V',
    minuscula: 'v',
    nombre: 'Letra V',
    sonidoOnomatopeya: '¡V! Viento que sopla fuerte.',
    articulacionTip: 'En español latinoamericano suena igual de suave y dulce que la B.',
    colorBg: 'bg-indigo-100',
    colorBorder: 'border-indigo-400',
    colorText: 'text-indigo-900',
    palabraEjemplo: {
      palabra: 'Vaca',
      emoji: '🐮',
      silabas: ['Va', 'ca'],
      oracion: 'La vaca come pasto verde en el campo y nos da rica leche.',
      descripcion: 'Animalito de granja con manchitas blancas y negras.'
    },
    silabas: [
      { silaba: 'va', ejemploPalabra: 'Vaso', emoji: '🥛' },
      { silaba: 've', ejemploPalabra: 'Vela', emoji: '🕯️' },
      { silaba: 'vi', ejemploPalabra: 'Violín', emoji: '🎻' },
      { silaba: 'vo', ejemploPalabra: 'Volantín', emoji: '🪁' },
      { silaba: 'vu', ejemploPalabra: 'Vuelo', emoji: '🛫' }
    ]
  },
  {
    id: 'f',
    letra: 'F',
    minuscula: 'f',
    nombre: 'Letra F',
    sonidoOnomatopeya: '¡F! Como cuando soplas suavemente la velita de cumpleaños.',
    articulacionTip: 'Dientes de arriba tocan suavemente el labio de abajo y dejas salir aire fresco.',
    colorBg: 'bg-red-100',
    colorBorder: 'border-red-400',
    colorText: 'text-red-900',
    palabraEjemplo: {
      palabra: 'Frutilla',
      emoji: '🍓',
      silabas: ['Fru', 'ti', 'lla'],
      oracion: 'Comemos frutilla fresca y dulce con crema en la once.',
      descripcion: 'Fruta roja con pepitas doradas muy popular en el sur de Chile.'
    },
    silabas: [
      { silaba: 'fa', ejemploPalabra: 'Farol', emoji: '🏮' },
      { silaba: 'fe', ejemploPalabra: 'Feliz', emoji: '😊' },
      { silaba: 'fi', ejemploPalabra: 'Fiesta', emoji: '🎈' },
      { silaba: 'fo', ejemploPalabra: 'Foca', emoji: '🦭' },
      { silaba: 'fu', ejemploPalabra: 'Fuego', emoji: '🔥' }
    ]
  },
  {
    id: 'g',
    letra: 'G',
    minuscula: 'g',
    nombre: 'Letra G',
    sonidoOnomatopeya: '¡G! Como gárgaras de agua tibia.',
    articulacionTip: 'Sonido suave que sale desde el fondo de la garganta con la lengua atrás.',
    colorBg: 'bg-lime-100',
    colorBorder: 'border-lime-400',
    colorText: 'text-lime-900',
    palabraEjemplo: {
      palabra: 'Guanaco',
      emoji: '🦙',
      silabas: ['Gua', 'na', 'co'],
      oracion: 'El guanaco corre libre y veloz por las llanuras de Magallanes.',
      descripcion: 'Animalito andino pariente de la llama que vive en Chile.'
    },
    silabas: [
      { silaba: 'ga', ejemploPalabra: 'Gato', emoji: '🐱' },
      { silaba: 'ge', ejemploPalabra: 'Gelatina', emoji: '🍮' },
      { silaba: 'gi', ejemploPalabra: 'Girasol', emoji: '🌻' },
      { silaba: 'go', ejemploPalabra: 'Gorra', emoji: '🧢' },
      { silaba: 'gu', ejemploPalabra: 'Gusano', emoji: '🐛' }
    ]
  },
  {
    id: 'j',
    letra: 'J',
    minuscula: 'j',
    nombre: 'Letra J',
    sonidoOnomatopeya: '¡J! Como una risita pícara.',
    articulacionTip: 'Aire raspadito suave en la garganta con la boca abierta.',
    colorBg: 'bg-amber-100',
    colorBorder: 'border-amber-400',
    colorText: 'text-amber-900',
    palabraEjemplo: {
      palabra: 'Jirafa',
      emoji: '🦒',
      silabas: ['Ji', 'ra', 'fa'],
      oracion: 'La jirafa de cuello largo alcanza las hojas más altas del árbol.',
      descripcion: 'Animalito muy alto con cuello largo y lindas manchas.'
    },
    silabas: [
      { silaba: 'ja', ejemploPalabra: 'Jabón', emoji: '🧼' },
      { silaba: 'je', ejemploPalabra: 'Jeringa', emoji: '💉' },
      { silaba: 'ji', ejemploPalabra: 'Jirafa', emoji: '🦒' },
      { silaba: 'jo', ejemploPalabra: 'Joya', emoji: '💎' },
      { silaba: 'ju', ejemploPalabra: 'Juguete', emoji: '🧸' }
    ]
  },
  {
    id: 'r_suave',
    letra: 'R',
    minuscula: 'r',
    nombre: 'Letra R (Suave)',
    sonidoOnomatopeya: '¡R suave! Un toquecito de lengüita en el paladar.',
    articulacionTip: 'La punta de la lengua toca una sola vez arriba y cae de inmediato.',
    colorBg: 'bg-emerald-100',
    colorBorder: 'border-emerald-400',
    colorText: 'text-emerald-900',
    palabraEjemplo: {
      palabra: 'Pera',
      emoji: '🍐',
      silabas: ['Pe', 'ra'],
      oracion: 'La pera verde es jugosa, dulce y muy rica de comer.',
      descripcion: 'Fruta de forma acampanada con cáscara delgada y verde.'
    },
    silabas: [
      { silaba: 'ra', ejemploPalabra: 'Caracol', emoji: '🐌' },
      { silaba: 're', ejemploPalabra: 'Sirena', emoji: '🧜‍♀️' },
      { silaba: 'ri', ejemploPalabra: 'Mariposa', emoji: '🦋' },
      { silaba: 'ro', ejemploPalabra: 'Toro', emoji: '🐂' },
      { silaba: 'ru', ejemploPalabra: 'Oruga', emoji: '🐛' }
    ]
  },
  {
    id: 'rr_fuerte',
    letra: 'RR',
    minuscula: 'rr',
    nombre: 'Letra R Fuerte / RR',
    sonidoOnomatopeya: '¡RR fuerte! Como el motor de una moto veloz.',
    articulacionTip: 'La lengua vibra varias veces arriba en el paladar con aire fuerte.',
    colorBg: 'bg-teal-100',
    colorBorder: 'border-teal-400',
    colorText: 'text-teal-900',
    palabraEjemplo: {
      palabra: 'Perro',
      emoji: '🐶',
      silabas: ['Pe', 'rro'],
      oracion: 'El perrito mueve la colita contento cuando saluda a los niños.',
      descripcion: 'El mejor amigo peludo de la casa que ladra feliz.'
    },
    silabas: [
      { silaba: 'rra', ejemploPalabra: 'Guitarra', emoji: '🎸' },
      { silaba: 'rre', ejemploPalabra: 'Carreta', emoji: '🛒' },
      { silaba: 'rri', ejemploPalabra: 'Barril', emoji: '🛢️' },
      { silaba: 'rro', ejemploPalabra: 'Zorro', emoji: '🦊' },
      { silaba: 'rru', ejemploPalabra: 'Serrucho', emoji: '🪚' }
    ]
  },
  {
    id: 'ch',
    letra: 'CH',
    minuscula: 'ch',
    nombre: 'Dígrafo CH',
    sonidoOnomatopeya: '¡CH! Como el trencito a vapor chiqui-chaca.',
    articulacionTip: 'Labios redonditos, lengua pegada arriba y sueltas el aire con fuerza hacia adelante.',
    colorBg: 'bg-yellow-100',
    colorBorder: 'border-yellow-400',
    colorText: 'text-yellow-900',
    palabraEjemplo: {
      palabra: 'Choclo',
      emoji: '🌽',
      silabas: ['Cho', 'clo'],
      oracion: 'Comemos rico choclo dulce con mantequilla en el almuerzo.',
      descripcion: 'Mazorca con granos amarillos muy querida en las comidas chilenas.'
    },
    silabas: [
      { silaba: 'cha', ejemploPalabra: 'Chaleco', emoji: '🦺' },
      { silaba: 'che', ejemploPalabra: 'Chupete', emoji: '🍼' },
      { silaba: 'chi', ejemploPalabra: 'Chilote', emoji: '🛶' },
      { silaba: 'cho', ejemploPalabra: 'Chomba', emoji: '🧶' },
      { silaba: 'chu', ejemploPalabra: 'Churros', emoji: '🥖' }
    ]
  },
  {
    id: 'll',
    letra: 'LL',
    minuscula: 'll',
    nombre: 'Dígrafo LL',
    sonidoOnomatopeya: '¡LL! Como gotas de lluvia cayendo en el techo.',
    articulacionTip: 'El lomo de la lengua toca el paladar duro en el centro de la boca.',
    colorBg: 'bg-cyan-100',
    colorBorder: 'border-cyan-400',
    colorText: 'text-cyan-900',
    palabraEjemplo: {
      palabra: 'Llama',
      emoji: '🦙',
      silabas: ['Lla', 'ma'],
      oracion: 'La llama camina tranquila por el altiplano del norte de Chile.',
      descripcion: 'Animalito de cuello largo con lana abrigadora y suave.'
    },
    silabas: [
      { silaba: 'lla', ejemploPalabra: 'Llave', emoji: '🔑' },
      { silaba: 'lle', ejemploPalabra: 'Galleta', emoji: '🍪' },
      { silaba: 'lli', ejemploPalabra: 'Pollito', emoji: '🐥' },
      { silaba: 'llo', ejemploPalabra: 'Llorar', emoji: '💧' },
      { silaba: 'llu', ejemploPalabra: 'Lluvia', emoji: '🌧️' }
    ]
  },
  {
    id: 'n_tilde',
    letra: 'Ñ',
    minuscula: 'ñ',
    nombre: 'Letra Ñ',
    sonidoOnomatopeya: '¡Ñ! Como cuando comemos algo delicioso.',
    articulacionTip: 'Presiona el centro de la lengua contra el cielo de la boca y emite el sonido por la nariz.',
    colorBg: 'bg-pink-100',
    colorBorder: 'border-pink-400',
    colorText: 'text-pink-900',
    palabraEjemplo: {
      palabra: 'Ñandú',
      emoji: '🦤',
      silabas: ['Ñan', 'dú'],
      oracion: 'El ñandú corre muy rápido por la Patagonia con sus patas largas.',
      descripcion: 'Ave gigante y veloz que vive en el extremo sur de Chile.'
    },
    silabas: [
      { silaba: 'ña', ejemploPalabra: 'Añañuca', emoji: '🌺' },
      { silaba: 'ñe', ejemploPalabra: 'Muñeca', emoji: '🪆' },
      { silaba: 'ñi', ejemploPalabra: 'Piña', emoji: '🍍' },
      { silaba: 'ño', ejemploPalabra: 'Niño', emoji: '👦' },
      { silaba: 'ñu', ejemploPalabra: 'Ñandú', emoji: '🦤' }
    ]
  },
  {
    id: 'a',
    letra: 'A',
    minuscula: 'a',
    nombre: 'Letra A',
    sonidoOnomatopeya: '¡A! Como cuando abrimos la boca para decir ah.',
    articulacionTip: 'Abre la boca grande y deja salir la voz con suavidad.',
    colorBg: 'bg-red-100',
    colorBorder: 'border-red-400',
    colorText: 'text-red-900',
    palabraEjemplo: {
      palabra: 'Árbol',
      emoji: '🌳',
      silabas: ['Ár', 'bol'],
      oracion: 'El árbol grande da sombra y casita a los pajaritos.',
      descripcion: 'Planta alta con tronco, ramas y hojas verdes.'
    },
    silabas: [
      { silaba: 'a', ejemploPalabra: 'Abeja', emoji: '🐝' },
      { silaba: 'á', ejemploPalabra: 'Árbol', emoji: '🌳' },
      { silaba: 'al', ejemploPalabra: 'Almendra', emoji: '🌰' },
      { silaba: 'an', ejemploPalabra: 'Antena', emoji: '📡' },
      { silaba: 'ar', ejemploPalabra: 'Arcoíris', emoji: '🌈' }
    ]
  },
  {
    id: 'e',
    letra: 'E',
    minuscula: 'e',
    nombre: 'Letra E',
    sonidoOnomatopeya: '¡E! Como cuando nos sorprendemos: ¡eh!',
    articulacionTip: 'Sonríe suavemente y deja la boca entreabierta para emitir la voz.',
    colorBg: 'bg-orange-100',
    colorBorder: 'border-orange-400',
    colorText: 'text-orange-900',
    palabraEjemplo: {
      palabra: 'Estrella',
      emoji: '⭐',
      silabas: ['Es', 'tre', 'lla'],
      oracion: 'Una estrella brillante aparece en el cielo oscuro.',
      descripcion: 'Luz que vemos en el cielo durante la noche.'
    },
    silabas: [
      { silaba: 'e', ejemploPalabra: 'Elefante', emoji: '🐘' },
      { silaba: 'es', ejemploPalabra: 'Estrella', emoji: '⭐' },
      { silaba: 'en', ejemploPalabra: 'Ensalada', emoji: '🥗' },
      { silaba: 'el', ejemploPalabra: 'Elote', emoji: '🌽' },
      { silaba: 'er', ejemploPalabra: 'Erizo', emoji: '🦔' }
    ]
  },
  {
    id: 'h',
    letra: 'H',
    minuscula: 'h',
    nombre: 'Letra H',
    sonidoOnomatopeya: 'La H es silenciosa, como un susurro que no se escucha.',
    articulacionTip: 'Recuerda que la H no tiene sonido cuando está al inicio de una palabra.',
    colorBg: 'bg-sky-100',
    colorBorder: 'border-sky-400',
    colorText: 'text-sky-900',
    palabraEjemplo: {
      palabra: 'Helado',
      emoji: '🍦',
      silabas: ['He', 'la', 'do'],
      oracion: 'Disfruto un helado fresco en una tarde soleada.',
      descripcion: 'Postre frío, dulce y cremoso que nos encanta.'
    },
    silabas: [
      { silaba: 'ha', ejemploPalabra: 'Hada', emoji: '🧚' },
      { silaba: 'he', ejemploPalabra: 'Helado', emoji: '🍦' },
      { silaba: 'hi', ejemploPalabra: 'Hilo', emoji: '🧵' },
      { silaba: 'ho', ejemploPalabra: 'Hoja', emoji: '🍃' },
      { silaba: 'hu', ejemploPalabra: 'Humo', emoji: '💨' }
    ]
  },
  {
    id: 'i',
    letra: 'I',
    minuscula: 'i',
    nombre: 'Letra I',
    sonidoOnomatopeya: '¡I! Como el sonido de una campanita pequeña.',
    articulacionTip: 'Sonríe, junta un poco los dientes y deja salir una voz finita.',
    colorBg: 'bg-yellow-100',
    colorBorder: 'border-yellow-400',
    colorText: 'text-yellow-900',
    palabraEjemplo: {
      palabra: 'Isla',
      emoji: '🏝️',
      silabas: ['Is', 'la'],
      oracion: 'La isla está rodeada de agua azul y tiene palmeras.',
      descripcion: 'Porción de tierra rodeada completamente por agua.'
    },
    silabas: [
      { silaba: 'i', ejemploPalabra: 'Iglú', emoji: '🏠' },
      { silaba: 'is', ejemploPalabra: 'Isla', emoji: '🏝️' },
      { silaba: 'in', ejemploPalabra: 'Insecto', emoji: '🐞' },
      { silaba: 'im', ejemploPalabra: 'Imán', emoji: '🧲' },
      { silaba: 'ir', ejemploPalabra: 'Iris', emoji: '🌈' }
    ]
  },
  {
    id: 'k',
    letra: 'K',
    minuscula: 'k',
    nombre: 'Letra K',
    sonidoOnomatopeya: '¡K! Como un golpecito seco y divertido.',
    articulacionTip: 'La parte de atrás de la lengua toca el paladar y suelta el aire.',
    colorBg: 'bg-violet-100',
    colorBorder: 'border-violet-400',
    colorText: 'text-violet-900',
    palabraEjemplo: {
      palabra: 'Koala',
      emoji: '🐨',
      silabas: ['Ko', 'a', 'la'],
      oracion: 'El koala duerme abrazado a la rama de un árbol.',
      descripcion: 'Animalito australiano que vive en los árboles.'
    },
    silabas: [
      { silaba: 'ka', ejemploPalabra: 'Kárate', emoji: '🥋' },
      { silaba: 'ke', ejemploPalabra: 'Kéfir', emoji: '🥛' },
      { silaba: 'ki', ejemploPalabra: 'Kiwi', emoji: '🥝' },
      { silaba: 'ko', ejemploPalabra: 'Koala', emoji: '🐨' },
      { silaba: 'ku', ejemploPalabra: 'Kung-fu', emoji: '🥋' }
    ]
  },
  {
    id: 'o',
    letra: 'O',
    minuscula: 'o',
    nombre: 'Letra O',
    sonidoOnomatopeya: '¡O! Como cuando vemos algo muy sorprendente.',
    articulacionTip: 'Redondea los labios formando un círculo y deja salir la voz.',
    colorBg: 'bg-amber-100',
    colorBorder: 'border-amber-400',
    colorText: 'text-amber-900',
    palabraEjemplo: {
      palabra: 'Oso',
      emoji: '🐻',
      silabas: ['O', 'so'],
      oracion: 'El oso busca miel y camina despacito por el bosque.',
      descripcion: 'Animal grande y peludo que vive cerca de los bosques.'
    },
    silabas: [
      { silaba: 'o', ejemploPalabra: 'Oso', emoji: '🐻' },
      { silaba: 'ol', ejemploPalabra: 'Ola', emoji: '🌊' },
      { silaba: 'om', ejemploPalabra: 'Ombú', emoji: '🌳' },
      { silaba: 'on', ejemploPalabra: 'Onda', emoji: '〰️' },
      { silaba: 'or', ejemploPalabra: 'Oruga', emoji: '🐛' }
    ]
  },
  {
    id: 'q',
    letra: 'Q',
    minuscula: 'q',
    nombre: 'Letra Q',
    sonidoOnomatopeya: '¡Q! La Q casi siempre camina acompañada de la U.',
    articulacionTip: 'La Q suena como la K cuando aparece antes de UE o UI.',
    colorBg: 'bg-rose-100',
    colorBorder: 'border-rose-400',
    colorText: 'text-rose-900',
    palabraEjemplo: {
      palabra: 'Queso',
      emoji: '🧀',
      silabas: ['Que', 'so'],
      oracion: 'Mi sándwich lleva queso derretido y pan calentito.',
      descripcion: 'Alimento suave o firme que se prepara con leche.'
    },
    silabas: [
      { silaba: 'que', ejemploPalabra: 'Queso', emoji: '🧀' },
      { silaba: 'qui', ejemploPalabra: 'Quince', emoji: '🔢' },
      { silaba: 'qué', ejemploPalabra: 'Qué', emoji: '❓' },
      { silaba: 'qui', ejemploPalabra: 'Quimera', emoji: '🐲' },
      { silaba: 'que', ejemploPalabra: 'Querubín', emoji: '👼' }
    ]
  },
  {
    id: 'u',
    letra: 'U',
    minuscula: 'u',
    nombre: 'Letra U',
    sonidoOnomatopeya: '¡U! Como cuando sopla el viento en la montaña.',
    articulacionTip: 'Redondea los labios y llévalos hacia adelante para decir U.',
    colorBg: 'bg-emerald-100',
    colorBorder: 'border-emerald-400',
    colorText: 'text-emerald-900',
    palabraEjemplo: {
      palabra: 'Uva',
      emoji: '🍇',
      silabas: ['U', 'va'],
      oracion: 'Las uvas dulces crecen juntas en un racimo.',
      descripcion: 'Frutitas redondas que pueden ser verdes o moradas.'
    },
    silabas: [
      { silaba: 'u', ejemploPalabra: 'Uva', emoji: '🍇' },
      { silaba: 'ul', ejemploPalabra: 'Ulpo', emoji: '🥣' },
      { silaba: 'un', ejemploPalabra: 'Uno', emoji: '1️⃣' },
      { silaba: 'ur', ejemploPalabra: 'Urso', emoji: '🐻' },
      { silaba: 'us', ejemploPalabra: 'Uslero', emoji: '🪵' }
    ]
  },
  {
    id: 'w',
    letra: 'W',
    minuscula: 'w',
    nombre: 'Letra W',
    sonidoOnomatopeya: '¡W! La W aparece en algunas palabras tomadas de otros idiomas.',
    articulacionTip: 'En español suele sonar como U o como una V suave, según la palabra.',
    colorBg: 'bg-cyan-100',
    colorBorder: 'border-cyan-400',
    colorText: 'text-cyan-900',
    palabraEjemplo: {
      palabra: 'Wafle',
      emoji: '🧇',
      silabas: ['Wa', 'fle'],
      oracion: 'Preparamos un wafle calentito para la once.',
      descripcion: 'Masa dulce con cuadritos que se come con fruta o miel.'
    },
    silabas: [
      { silaba: 'wa', ejemploPalabra: 'Wafle', emoji: '🧇' },
      { silaba: 'we', ejemploPalabra: 'Web', emoji: '🌐' },
      { silaba: 'wi', ejemploPalabra: 'Wifi', emoji: '📶' },
      { silaba: 'wo', ejemploPalabra: 'Wok', emoji: '🍳' },
      { silaba: 'wu', ejemploPalabra: 'Wushu', emoji: '🥋' }
    ]
  },
  {
    id: 'x',
    letra: 'X',
    minuscula: 'x',
    nombre: 'Letra X',
    sonidoOnomatopeya: '¡X! La X puede sonar como KS en muchas palabras.',
    articulacionTip: 'Junta el sonido K con una S: ks, como en taxi o xilófono.',
    colorBg: 'bg-indigo-100',
    colorBorder: 'border-indigo-400',
    colorText: 'text-indigo-900',
    palabraEjemplo: {
      palabra: 'Xilófono',
      emoji: '🎵',
      silabas: ['Xi', 'ló', 'fo', 'no'],
      oracion: 'Toco el xilófono y escucho sus notas de colores.',
      descripcion: 'Instrumento con láminas que suenan al golpearlas.'
    },
    silabas: [
      { silaba: 'xa', ejemploPalabra: 'Xantina', emoji: '🧪' },
      { silaba: 'xe', ejemploPalabra: 'Xenón', emoji: '💡' },
      { silaba: 'xi', ejemploPalabra: 'Xilófono', emoji: '🎵' },
      { silaba: 'xo', ejemploPalabra: 'Xoloitzcuintle', emoji: '🐕' },
      { silaba: 'xu', ejemploPalabra: 'Xul', emoji: '📖' }
    ]
  },
  {
    id: 'y',
    letra: 'Y',
    minuscula: 'y',
    nombre: 'Letra Y',
    sonidoOnomatopeya: '¡Y! La Y puede sonar como I o como LL.',
    articulacionTip: 'Como vocal suena I; al inicio de algunas palabras suena parecido a LL.',
    colorBg: 'bg-lime-100',
    colorBorder: 'border-lime-400',
    colorText: 'text-lime-900',
    palabraEjemplo: {
      palabra: 'Yate',
      emoji: '⛵',
      silabas: ['Ya', 'te'],
      oracion: 'El yate navega tranquilo por el mar azul.',
      descripcion: 'Barco pequeño y cómodo para pasear por el agua.'
    },
    silabas: [
      { silaba: 'ya', ejemploPalabra: 'Yate', emoji: '⛵' },
      { silaba: 'ye', ejemploPalabra: 'Yeso', emoji: '🧱' },
      { silaba: 'yi', ejemploPalabra: 'Yin', emoji: '☯️' },
      { silaba: 'yo', ejemploPalabra: 'Yoyo', emoji: '🪀' },
      { silaba: 'yu', ejemploPalabra: 'Yuca', emoji: '🥔' }
    ]
  },
  {
    id: 'z',
    letra: 'Z',
    minuscula: 'z',
    nombre: 'Letra Z',
    sonidoOnomatopeya: '¡Z! Como el zumbido de una abejita o el sueño.',
    articulacionTip: 'En Chile suena como S: dientes cerca y aire por el centro de la boca.',
    colorBg: 'bg-fuchsia-100',
    colorBorder: 'border-fuchsia-400',
    colorText: 'text-fuchsia-900',
    palabraEjemplo: {
      palabra: 'Zapato',
      emoji: '👟',
      silabas: ['Za', 'pa', 'to'],
      oracion: 'Me pongo los zapatos antes de salir a jugar.',
      descripcion: 'Prenda que usamos en los pies para caminar y correr.'
    },
    silabas: [
      { silaba: 'za', ejemploPalabra: 'Zapato', emoji: '👟' },
      { silaba: 'ze', ejemploPalabra: 'Zeta', emoji: '🔤' },
      { silaba: 'zi', ejemploPalabra: 'Zigzag', emoji: '〰️' },
      { silaba: 'zo', ejemploPalabra: 'Zorro', emoji: '🦊' },
      { silaba: 'zu', ejemploPalabra: 'Zumo', emoji: '🧃' }
    ]
  }
].sort((a, b) => {
  const orden = ['A', 'B', 'C', 'CH', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'LL', 'M', 'N', 'Ñ', 'O', 'P', 'Q', 'R', 'RR', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  return orden.indexOf(a.letra) - orden.indexOf(b.letra);
});
