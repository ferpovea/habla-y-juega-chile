import { describe, expect, it } from 'vitest';
import { DICCIONARIO_CHILE } from './diccionario';
import { ordenarRSuave } from './ordenR';
import type { Palabra } from '../types';

const porId = (id: string): Palabra => {
  const p = DICCIONARIO_CHILE.find(x => x.id === id);
  if (!p) throw new Error(`No existe la palabra ${id}`);
  return p;
};

const soloLetras = (s: string) => s.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
const tieneR = (p: Palabra) => /r/i.test(p.palabra);

describe('datos del diccionario', () => {
  it('tiene id únicos', () => {
    const ids = DICCIONARIO_CHILE.map(p => p.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('tiene los campos obligatorios', () => {
    const incompletas = DICCIONARIO_CHILE.filter(p =>
      !p.id || !p.palabra || !p.categoria || !p.categoriaNombre || !p.fonemaDestacado ||
      !p.tipoR || !p.apoyoVisual || !p.textoPronunciacion || !p.silabas?.length
    ).map(p => p.id);
    expect(incompletas).toEqual([]);
  });

  it('tiene sílabas que reconstruyen la palabra', () => {
    const malas = DICCIONARIO_CHILE.filter(
      p => soloLetras(p.silabas.join('')) !== soloLetras(p.palabra)
    ).map(p => `${p.palabra}: ${p.silabas.join('-')}`);
    expect(malas).toEqual([]);
  });

  it('solo marca un tipo de R en palabras escritas con R', () => {
    const malas = DICCIONARIO_CHILE.filter(p => p.tipoR !== 'no' && !tieneR(p));
    expect(malas.map(p => p.palabra)).toEqual([]);
  });

  it('D19: no hay palabras sin R en los ejercicios de R', () => {
    for (const id of ['zapato', 'bocina', 'zorrillo']) {
      expect(porId(id).tipoR, id).toBe('no');
    }
  });

  it('D20: la R suave es solo la de un golpe entre vocales', () => {
    const malas = DICCIONARIO_CHILE.filter(
      p => p.tipoR === 'suave' && !/[aeiouáéíóúü]r[aeiouáéíóúü]/i.test(p.palabra)
    ).map(p => p.palabra);
    expect(malas).toEqual([]);
  });

  it('D21: toda palabra escrita con R tiene un tipo de R', () => {
    const malas = DICCIONARIO_CHILE.filter(p => p.tipoR === 'no' && tieneR(p)).map(p => p.palabra);
    expect(malas).toEqual([]);
  });

  it('D22: Gorrión y Chucao están bien separadas', () => {
    const silabas = (palabra: string) =>
      DICCIONARIO_CHILE.find(p => p.palabra === palabra)?.silabas;
    expect(silabas('Gorrión')).toEqual(['Go', 'rrión']);
    expect(silabas('Chucao')).toEqual(['Chu', 'ca', 'o']);
  });

  it('reparte las 218 palabras por tipo de R', () => {
    const cuenta = (tipo: string) => DICCIONARIO_CHILE.filter(p => p.tipoR === tipo).length;
    expect(DICCIONARIO_CHILE).toHaveLength(218);
    expect([cuenta('suave'), cuenta('fuerte'), cuenta('traba'), cuenta('final'), cuenta('no')])
      .toEqual([48, 53, 14, 10, 93]);
  });

  it('empieza la R suave por Pera', () => {
    const suaves = ordenarRSuave(DICCIONARIO_CHILE.filter(p => p.tipoR === 'suave'));
    expect(suaves.slice(0, 5).map(p => p.palabra)).toEqual(['Pera', 'Loro', 'Toro', 'Aro', 'Cara']);
  });
});
