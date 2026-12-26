// Genera docs/guion-grabacion.md desde los datos: npm run generate:guion
import { writeFileSync } from 'node:fs';
import { DICCIONARIO_CHILE, PARES_R, obtenerOracionPalabra } from '../src/data/diccionario';
import { FRASES } from '../src/data/frases';
import { SILABARIO_DATA } from '../src/data/silabarioData';
import { claveFrase, clavePalabra, claveSilaba, esRSuave, rSuaveApoyada } from '../src/utils/voz/claves';

const silabas = new Map<string, string>();
const agregar = (silaba: string, suave: boolean) => {
  const texto = silaba.toLowerCase();
  silabas.set(
    claveSilaba(texto, suave),
    suave ? `${texto} (un solo golpe, como en «${rSuaveApoyada(texto)}», sin la vocal de apoyo)` : texto
  );
};
for (const letra of SILABARIO_DATA) {
  for (const s of letra.silabas) agregar(s.silaba, letra.id === 'r_suave');
}
for (const p of DICCIONARIO_CHILE) {
  p.silabas.forEach((s, i) => agregar(p.silabasVoz?.[i] || s, esRSuave(p.silabas, i)));
}

const archivo = (clave: string) => `${clave.replace(/:/g, '-')}.mp3`;
const tabla = (filas: Array<[string, string]>) =>
  ['| Clave | Archivo | Decir |', '|---|---|---|', ...filas.map(([c, d]) => `| \`${c}\` | ${archivo(c)} | ${d} |`)].join('\n');
const sinRepetir = (filas: Array<[string, string]>) => [...new Map(filas)];

const secciones: Array<[string, Array<[string, string]>]> = [
  ['1. Sílabas', [...silabas].sort(([a], [b]) => a.localeCompare(b, 'es'))],
  ['2. Palabras', DICCIONARIO_CHILE.map(p => [clavePalabra(p.id), p.textoPronunciacion])],
  ['2b. Pares de R', PARES_R.flat().filter(p => !DICCIONARIO_CHILE.some(d => d.textoPronunciacion.toLowerCase() === p)).map(p => [claveFrase(p), p])],
  ['3. Frases fijas', sinRepetir(Object.values(FRASES).flat().map(f => [claveFrase(f), f]))],
  ['4. Oraciones (al final)', sinRepetir(DICCIONARIO_CHILE.map(p => {
    const oracion = obtenerOracionPalabra(p);
    return [claveFrase(oracion), oracion];
  }))]
];

const texto = `# Guion de grabación

Generado con \`npm run generate:guion\`. No editar a mano.

## Pauta de voz

- Persona adulta chilena, con autorización escrita para usar su voz.
- Voz clara y cálida, sin exagerar.
- Conservar las S finales y las D, sin sonar española.
- \`ch\` como en «leche», no «sh». \`ll\` igual que \`y\`. \`z\` igual que \`s\`.
- La R suave aislada se graba como un solo golpe.
- MP3 mono. Un archivo por fila.

## Cómo instalar una grabación

1. Copiar el archivo a \`public/audio/\`.
2. Agregar en \`src/data/audios.ts\`: \`'clave': '/audio/archivo.mp3'\`.

${secciones.map(([titulo, filas]) => `## ${titulo} (${filas.length})\n\n${tabla(filas)}`).join('\n\n')}
`;

writeFileSync('docs/guion-grabacion.md', texto);
console.log(secciones.map(([t, f]) => `${t}: ${f.length}`).join('\n'));
