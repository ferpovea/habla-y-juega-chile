// Compara lo que devolvió el reconocedor con la palabra esperada.
// Un reconocedor adivina palabras, no mide articulación: esto no diagnostica nada.

export type Resultado = 'correcta' | 'casi' | 'distinta' | 'no_escuchada';

export interface Evaluacion {
  resultado: Resultado;
  reconocida: string;
}

const ARTICULOS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas']);

// Minúsculas, sin signos ni tildes, conservando la Ñ.
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFC')
    .replace(/ñ/g, '#')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/#/g, 'ñ')
    .replace(/[^a-zñ]+/g, ' ')
    .trim();
}

// Iguala lo que en Chile suena igual: b/v, s/z/c ante e-i, ll/y, g/j ante e-i y la h muda.
function sonido(palabra: string): string {
  return palabra
    .replace(/ch/g, '1')
    .replace(/^hie/, 'ye')
    .replace(/h/g, '')
    .replace(/1/g, 'ch')
    .replace(/v/g, 'b')
    .replace(/ll/g, 'y')
    .replace(/qu(?=[ei])/g, 'k')
    .replace(/c(?=[ei])/g, 's')
    .replace(/c(?!h)/g, 'k')
    .replace(/z/g, 's')
    .replace(/g(?=[ei])/g, 'j');
}

// Forma en la que los cambios típicos de la R (rr/r, l, d) dejan de distinguirse.
const sinDistinguirR = (s: string) => s.replace(/rr/g, 'r').replace(/[ld]/g, 'r');

function comparar(reconocida: string, esperada: string): Resultado {
  const objetivo = normalizar(esperada).split(' ').map(sonido);
  let dichas = normalizar(reconocida).split(' ').filter(Boolean);
  if (dichas.length === 0) return 'no_escuchada';

  // "la palta" vale por "palta"
  while (dichas.length > objetivo.length && ARTICULOS.has(dichas[0])) dichas = dichas.slice(1);

  const dicho = dichas.map(sonido).join(' ');
  const meta = objetivo.join(' ');
  if (dicho === meta) return 'correcta';

  const hayR = meta.includes('r') || dicho.includes('r');
  return hayR && sinDistinguirR(dicho) === sinDistinguirR(meta) ? 'casi' : 'distinta';
}

const ORDEN: Resultado[] = ['correcta', 'casi', 'distinta', 'no_escuchada'];

// `alternativas` viene ordenada de la más a la menos probable.
export function evaluarPalabra(alternativas: string | string[], esperada: string): Evaluacion {
  const lista = Array.isArray(alternativas) ? alternativas : [alternativas];
  const evaluadas = lista.map(texto => ({ reconocida: texto.trim(), resultado: comparar(texto, esperada) }));
  if (evaluadas.length === 0) return { resultado: 'no_escuchada', reconocida: '' };

  // Si lo más probable fue el cambio típico de la R, una alternativa menos probable no lo borra.
  if (evaluadas[0].resultado === 'casi') return evaluadas[0];

  return evaluadas.reduce((mejor, e) => (ORDEN.indexOf(e.resultado) < ORDEN.indexOf(mejor.resultado) ? e : mejor));
}
