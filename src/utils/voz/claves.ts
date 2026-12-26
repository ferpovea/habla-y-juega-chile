const simplificar = (texto: string) =>
  texto
    .toLowerCase()
    .replace(/ñ/g, 'nh')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '');

export const claveSilaba = (silaba: string, rSuave = false) =>
  `silaba:${silaba.trim().toLowerCase()}${rSuave ? ':suave' : ''}`;

export const clavePalabra = (id: string) => `palabra:${id}`;

export const claveFrase = (texto: string) => `frase:${simplificar(texto)}`;

// R de un solo golpe: entre vocales (pe-ra). Al empezar la palabra o tras consonante suena fuerte.
export function esRSuave(silabas: string[], indice: number): boolean {
  return indice > 0 && /^r(?!r)/i.test(silabas[indice]) && /[aeiouáéíóúü]$/i.test(silabas[indice - 1]);
}

// Ejemplo para quien graba: el golpe suave de "ra" es el de "ara". La voz nunca lo dice así.
export const rSuaveApoyada = (silaba: string) => `a${silaba.toLowerCase()}`;
