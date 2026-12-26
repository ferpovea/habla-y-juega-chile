# Habla y Juega Chile

Apoyo para practicar el habla jugando, para niños de unos 4 años en Chile. Enseña vocabulario, vocales, sílabas y la R, con voz, micrófono y juegos. No reemplaza la evaluación de un fonoaudiólogo.

## Requisitos

- Node.js 24 o superior y npm.
- Para Android: Android Studio con SDK 37 y JDK 21.

La app no necesita claves ni servidor.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm ci` | Instala las dependencias |
| `npm run dev` | Abre la app en `http://localhost:3000` |
| `npm run lint` | Revisa los tipos |
| `npm test` | Ejecuta las pruebas |
| `npm run build` | Compila la web en `dist/` |
| `npm run preview` | Muestra la versión compilada |
| `npm run generate:html` | Crea `dist/habla-y-juega-chile.html`, un solo archivo |
| `npm run generate:guion` | Actualiza `docs/guion-grabacion.md` |
| `npm run android:sync` | Compila y copia la web a Android |
| `npm run android:open` | Abre el proyecto en Android Studio |

## Arquitectura

React 19, TypeScript, Vite, Tailwind 4 y Capacitor 9.

| Carpeta | Contenido |
|---|---|
| `src/components/` | Una sección por módulo y los componentes comunes |
| `src/data/` | Palabras, vocales, silabario, frases y registro de audios |
| `src/utils/voz/` | Voz y reconocimiento, con versión web y nativa |
| `src/utils/` | Evaluación de la palabra, progreso y permiso del micrófono |
| `public/assets/` | Dibujos propios (ver `docs/imagenes.md`) |
| `android/` | Plataforma Android (`com.hablajuega.chile`) |

La voz usa las grabaciones registradas en `src/data/audios.ts` y, si faltan, la voz del dispositivo, prefiriendo `es-CL`.

El archivo HTML único usa la voz y el micrófono del navegador, e incrusta dibujos, letras y grabaciones.

## Publicar en Google Play

Ver `docs/publicacion.md` y `docs/privacidad.md`. No compartas el keystore ni sus contraseñas, y no los guardes en el proyecto.
