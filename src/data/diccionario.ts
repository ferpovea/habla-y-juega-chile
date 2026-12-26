import { Palabra, Praxia, CategoriaId } from '../types';
import { PALABRAS_VOCALES_CONSONANTES } from './palabrasVocalesConsonantes';
import { PALABRAS_R_SUAVE } from './palabrasRSuave';
import { PALABRAS_R_FUERTE } from './palabrasRFuerte';
import { PALABRAS_CHILE } from './palabrasChile';

// DICCIONARIO MAESTRO CHILENO (+200 PALABRAS FONOLÓGICAS)
export const DICCIONARIO_CHILE: Palabra[] = [
  ...PALABRAS_VOCALES_CONSONANTES,
  ...PALABRAS_R_SUAVE,
  ...PALABRAS_R_FUERTE,
  ...PALABRAS_CHILE
];

// Oraciones infantiles chilenas complementarias
export const ORACIONES_CHILENAS: Record<string, string> = {
  auto: 'El auto rojo pasea por la ciudad.',
  ananuca: 'La añañuca florece hermosa en el desierto chileno.',
  espejo: 'Me miro en el espejo y sonrío feliz.',
  estufa: 'La estufa calienta la casa en los días de frío.',
  isla: 'La isla de Chiloé tiene casas de colores en el agua.',
  iguana: 'La iguana verde toma sol sobre las piedras.',
  oso: 'El oso regalón juega tranquilo en el bosque.',
  olla: 'En la olla grande la abuelita cocina una rica cazuela.',
  uva: 'Como uva dulce y jugosa en el verano.',
  uno: 'Cuento el número uno levantando mi dedito.',
  mama: 'Mi mamá me da un abrazo lleno de amor.',
  mesa: 'Nos sentamos a la mesa para tomar once en familia.',
  pan: 'Comemos pan crujiente con rica mantequilla.',
  polera: 'Me pongo mi polera favorita para salir a jugar.',
  palta: 'Le pongo rica palta molida a mi pancito.',
  pato: 'El pato nada contento diciendo cuac, cuac.',
  luna: 'La luna redonda alumbra el cielo de noche.',
  lapiz: 'Con mi lápiz de color dibujo un lindo dibujo.',
  sol: 'El sol brillante nos da luz y calorcito.',
  taza: 'Tomo leche tibia en mi taza de monitos.',
  pera: 'La pera verde es muy dulce y jugosa.',
  caracol: 'El caracol camina despacito y saca sus cachitos.',
  aros: 'Mi mamá usa lindos aros en sus orejitas.',
  mariposa: 'La mariposa de colores vuela entre las flores.',
  toro: 'El toro fuerte pasta en el prado verde.',
  poroto: 'Almorzamos ricos porotos con riendas bien calentitos.',
  cuchara: 'Tomo la sopa de verduras con mi cuchara regalona.',
  pajaro: 'El pájaro canta alegre arriba en el árbol.',
  oruga: 'La oruga pequeñita camina sobre una hojita verde.',
  arena: 'Hago un gran castillo con arena en la playa.',
  farol: 'El farol ilumina la calle cuando se hace de noche.',
  sirena: 'La sirena nada feliz entre las olas del mar.',
  tijeras: 'Uso las tijeras con cuidado para cortar papelitos.',
  pirata: 'El pirata navega en su barco buscando aventuras.',
  zapato: 'Me pongo mi zapato para salir al parque.',
  raton: 'El ratón come un trocito de queso sin hacer ruido.',
  rueda: 'La rueda de mi bicicleta gira muy rápido.',
  rama: 'El pajarito se posa en la rama del árbol.',
  rana: 'La ranita verde salta alto en la laguna.',
  reloj: 'El reloj de pared hace tic tac todo el día.',
  regalo: 'Abrí una cajita con un hermoso regalo sorpresa.',
  rio: 'El agua fresca del río baja desde la montaña.',
  ropa: 'Doblo mi ropa limpia y la guardo en el cajón.',
  rosa: 'La rosa del jardín tiene pétalos muy suaves.',
  robot: 'El robot de juguete camina haciendo luces de colores.',
  perro: 'El perro mueve la cola contento al verme llegar.',
  carro: 'El carro avanza con ruedas veloces.',
  zorro: 'El zorro veloz corre por el bosque del sur.',
  carreta: 'El caballito tira la carreta por el campo.',
  torre: 'Construí una torre muy alta con mis cubos de madera.',
  guitarra: 'Toco las cuerdas de la guitarra y canto una canción.',
  gorro: 'Me pongo mi gorro de lana para no tener frío.',
  jarro: 'En el jarro grande hay agüita fresca con limón.',
  tierra: 'Planté una semillita en la tierra húmeda del patio.',
  burro: 'El burrito manso camina por el sendero del cerro.',
  choclo: 'Comemos un rico pastel de choclo calientito.',
  guagua: 'La guagua regalona duerme tranquila en su cuna.',
  chomba: 'Mi abuelita me regaló una chomba muy calentita.',
  charquican: 'El charquicán con papas y zapallo es mi comida favorita.',
  chupalla: 'El huaso chileno usa su chupalla de paja en la fiesta.',
  volantin: 'El volantín se eleva alto en el cielo azul de septiembre.'
};

export function obtenerOracionPalabra(palabra: Palabra): string {
  if (palabra.oracion) return palabra.oracion;
  if (ORACIONES_CHILENAS[palabra.id]) return ORACIONES_CHILENAS[palabra.id];
  if (palabra.descripcionChilena) return palabra.descripcionChilena;
  return `La palabra de hoy es ${palabra.palabra}.`;
}

// Asegurar que cada objeto en DICCIONARIO_CHILE tenga la propiedad oracion poblada
DICCIONARIO_CHILE.forEach(p => {
  if (!p.oracion) {
    p.oracion = obtenerOracionPalabra(p);
  }
});

// Función para obtener una copia barajada (al azar) del diccionario o de una categoría
export function obtenerPalabrasMezcladas(categoria?: CategoriaId | 'todas'): Palabra[] {
  const base = (!categoria || categoria === 'todas')
    ? [...DICCIONARIO_CHILE]
    : DICCIONARIO_CHILE.filter(p => p.categoria === categoria);
  
  // Algoritmo Fisher-Yates para barajar al azar
  for (let i = base.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  return base;
}

// Función para obtener una sola palabra al azar
export function obtenerPalabraAlAzar(categoria?: CategoriaId | 'todas'): Palabra {
  const lista = (!categoria || categoria === 'todas')
    ? DICCIONARIO_CHILE
    : DICCIONARIO_CHILE.filter(p => p.categoria === categoria);
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice] || DICCIONARIO_CHILE[0];
}

// Ejercicios fonoaudiológicos de Praxias para la articulación lingual y rotacismo
export const PRAXIAS_FONOAUDIOLOGICAS: Praxia[] = [
  {
    id: 'praxia_conejito',
    titulo: 'El Conejito Alegre',
    subtitulo: 'Toca el techo de la boca',
    icono: '🐰',
    instruccion: 'Pon la puntita de tu lengua en el techo de tu boca, detrás de los dientes de arriba, ¡como un conejito curioso!',
    instruccionVoz: 'Pon la punta de tu lengua arriba en el paladar, detrás de los dientes, como un conejito.',
    tipoAnimacion: 'conejito',
    sonidoOnomatopeya: '¡Hop, hop!',
    colorFondo: 'from-pink-100 to-rose-200'
  },
  {
    id: 'praxia_caballito',
    titulo: 'El Caballito al Galope',
    subtitulo: 'Chasquido de lengua',
    icono: '🐴',
    instruccion: 'Pega la lengua arriba en el paladar y hazla sonar hacia abajo fuerte: ¡Cloc, cloc, cloc! ¡Como un caballo trotando!',
    instruccionVoz: 'Haz sonar tu lengua contra el paladar como un caballito trotando: ¡cloc, cloc, cloc!',
    tipoAnimacion: 'caballito',
    sonidoOnomatopeya: '¡Cloc, cloc, cloc!',
    colorFondo: 'from-amber-100 to-orange-200'
  },
  {
    id: 'praxia_motor',
    titulo: 'El Auto de Carreras',
    subtitulo: 'Vibración de labios y lengua',
    icono: '🏎️',
    instruccion: 'Junta tus labios flojitos y sopla fuerte para que vibren: ¡Brrrrrrr! ¡Haz rugir el motor!',
    instruccionVoz: 'Sopla con fuerza haciendo vibrar tus labios como el motor de un auto: ¡brrrrrrr!',
    tipoAnimacion: 'motor',
    sonidoOnomatopeya: '¡Brrrrrrr!',
    colorFondo: 'from-blue-100 to-cyan-200'
  },
  {
    id: 'praxia_dientes',
    titulo: 'El Cepillito Mágico',
    subtitulo: 'Limpiando con la lengua',
    icono: '🪥',
    instruccion: 'Pasa la punta de tu lengua por todos tus dientitos de arriba, uno por uno, como si fueras un cepillo mágico.',
    instruccionVoz: 'Pasa la puntita de tu lengua por detrás de tus dientes de arriba, despacito.',
    tipoAnimacion: 'dientes',
    sonidoOnomatopeya: '¡Shhh, limpio!',
    colorFondo: 'from-emerald-100 to-teal-200'
  },
  {
    id: 'praxia_bailarina',
    titulo: 'La Lengua Bailarina',
    subtitulo: 'De un lado a otro',
    icono: '💃',
    instruccion: 'Saca la punta de la lengua y muévela a una comisura de los labios, luego a la otra: ¡tic, tac, tic, tac!',
    instruccionVoz: 'Lleva la puntita de la lengua a una esquina de la boca y luego a la otra.',
    tipoAnimacion: 'bailarina',
    sonidoOnomatopeya: '¡Izquierda, derecha!',
    colorFondo: 'from-purple-100 to-indigo-200'
  }
];

export const FRASES_CHILENAS_MOTIVACION = [
  '¡Seco! ¡Lo hiciste bacán!',
  '¡Súper bien! ¡Qué linda pronunciación!',
  '¡Excelente! ¡Estás hablando clarito!',
  '¡Guau, eres una estrella chilena!',
  '¡Bien jugado! ¡Sigue así de genial!'
];
