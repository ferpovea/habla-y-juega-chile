// Elección de la voz: primero Chile, luego Latinoamérica, España y cualquier otra en español.

export interface VozDisponible {
  name: string;
  lang: string;
}

const LATINOAMERICA = ['es-419', 'es-us', 'es-mx', 'es-co', 'es-ar', 'es-pe'];
const NATURALES = ['natural', 'neural', 'online', 'premium', 'enhanced'];
const FEMENINAS = [
  'female', 'mujer', 'ana', 'carmen', 'catalina', 'dalia', 'elena', 'francisca', 'helena', 'isabel', 'laura',
  'luciana', 'maria', 'monica', 'paloma', 'paulina', 'rocio', 'salma', 'salome', 'sabina', 'sofia', 'ximena'
];

export const normalizarIdioma = (lang: string) => (lang || '').replace(/_/g, '-').toLowerCase();

const esEspanol = (v: VozDisponible) => /^(es|spa)(-|$)/.test(normalizarIdioma(v.lang));

// Menor es mejor.
function puntaje(v: VozDisponible): number[] {
  const lang = normalizarIdioma(v.lang);
  const nombre = v.name.toLowerCase();
  const latam = LATINOAMERICA.indexOf(lang);
  const grupo = lang === 'es-cl' ? 0 : latam >= 0 ? 1 : lang === 'es-es' ? 2 : 3;
  const palabras = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z]+/);
  return [
    grupo,
    /espeak|whisper/.test(nombre) ? 1 : 0,
    NATURALES.some(n => nombre.includes(n)) ? 0 : 1,
    latam >= 0 ? latam : 0,
    FEMENINAS.some(f => palabras.includes(f)) ? 0 : 1
  ];
}

export function elegirVoz<T extends VozDisponible>(voces: readonly T[]): T | null {
  const comparar = (a: T, b: T) => {
    const pa = puntaje(a);
    const pb = puntaje(b);
    const i = pa.findIndex((valor, idx) => valor !== pb[idx]);
    return i < 0 ? 0 : pa[i] - pb[i];
  };
  return voces.filter(esEspanol).sort(comparar)[0] ?? null;
}

// Convierte "es_CL" en "es-CL", el formato que esperan los motores de voz.
export function codigoIdioma(lang: string): string {
  const [idioma, region] = (lang || '').replace(/_/g, '-').split('-');
  return region ? `${idioma.toLowerCase()}-${region.toUpperCase()}` : idioma.toLowerCase();
}
