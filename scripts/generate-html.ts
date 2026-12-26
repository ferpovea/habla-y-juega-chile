// Junta la app web en un solo archivo HTML, con dibujos, letras y grabaciones incrustados.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const TIPOS: Record<string, string> = {
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

const incrustarArchivos = (texto: string) =>
  texto.replace(/\/(?:assets|audio)\/[\w.-]+\.(?:svg|mp3|woff2|woff)/g, ruta => {
    const archivo = `dist${ruta}`;
    if (!existsSync(archivo)) return ruta;
    return `data:${TIPOS[extname(ruta)]};base64,${readFileSync(archivo).toString('base64')}`;
  });

const leer = (ruta: string) => readFileSync(`dist/${ruta.replace(/^\//, '')}`, 'utf8');

let html = readFileSync('dist/index.html', 'utf8');

// Se reemplaza con funciones para que los "$" del contenido no se interpreten
for (const [etiqueta, ruta] of [...html.matchAll(/<link[^>]+href="(\/[^"]+\.css)"[^>]*>/g)]) {
  const css = incrustarArchivos(leer(ruta));
  html = html.replace(etiqueta, () => `<style>${css}</style>`);
}

for (const [etiqueta, ruta] of [...html.matchAll(/<script[^>]+src="(\/[^"]+\.js)"[^>]*><\/script>/g)]) {
  const codigo = Buffer.from(incrustarArchivos(leer(ruta)), 'utf8').toString('base64');
  html = html.replace(etiqueta, () => `<script type="module" src="data:text/javascript;base64,${codigo}"></script>`);
}

writeFileSync('dist/habla-y-juega-chile.html', html, 'utf8');
console.log('Generado dist/habla-y-juega-chile.html');
