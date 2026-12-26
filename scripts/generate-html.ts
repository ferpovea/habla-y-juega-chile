import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });

let html = readFileSync('dist/index.html', 'utf8');
const cssAssets = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"[^>]*>/g)];
const jsAssets = [...html.matchAll(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/g)];

for (const match of cssAssets) {
	const assetPath = match[1];
	const assetFile = `dist/${assetPath.replace(/^\//, '')}`;
	const css = readFileSync(assetFile, 'utf8');
	html = html.replace(match[0], `<style>${css}</style>`);
}

for (const match of jsAssets) {
	const assetPath = match[1];
	const assetFile = `dist/${assetPath.replace(/^\//, '')}`;
	const javascript = readFileSync(assetFile, 'utf8');
	const encodedJavascript = Buffer.from(javascript, 'utf8').toString('base64');
	html = html.replace(match[0], `<script type="module" src="data:text/javascript;base64,${encodedJavascript}"></script>`);
}

writeFileSync('dist/habla-y-juega-chile.html', html, 'utf8');
console.log('Generated dist/habla-y-juega-chile.html');