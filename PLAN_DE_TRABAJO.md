# Plan de trabajo: Habla y Juega Chile

Documento para una IA ejecutora sin contexto previo. Léelo completo antes de cambiar algo. Las líneas citadas corresponden al código del 26-12-2026; si ya cambió, busca por el nombre de la función o del texto.

## 1. Finalidad

App infantil de apoyo a la fonoaudiología para niños de unos 4 años en Chile. Enseña vocabulario, vocales, sílabas y la pronunciación de la R, con voz, micrófono y juegos. Se usa en navegador y en Android.

Fuentes: `metadata.json`, `index.html:7`, `src/App.tsx:89-97`, `src/data/diccionario.ts` y la sección "Publicar en Google Play" de `README.md`.

La app cumple su finalidad cuando:

1. **Se oye** en Android y en navegador, con un modelo de pronunciación correcto y lo más chileno posible.
2. **Enseña bien:** cada palabra, sílaba y consejo es fonéticamente correcto.
3. **Escucha con honestidad:** no celebra un error como acierto ni corrige rasgos normales del habla chilena.
4. **Suena a Chile** con naturalidad, sin caricatura.
5. **Puede usarla un niño que no lee**, con un adulto cerca y su privacidad protegida.

## 2. Estado actual

- React 19, TypeScript, Vite 6, Tailwind 4 y Capacitor 6. No hay servidor propio.
- `src/utils/audio.ts` concentra efectos, voz y evaluación. `src/components/` tiene un módulo por sección. `src/data/` tiene 218 palabras, 5 vocales y el silabario.
- `tsc --noEmit` pasa sin errores. No hay pruebas automáticas. Hay un repositorio git con rama `main` y un remoto `origin`; el estado analizado es el commit `bcae049`.
- **No hay prompts de IA que revisar.** `@google/genai` está instalado, pero `src/` y `scripts/` no lo usan.

No se ejecutó la app, no se compiló Android y no se probó en un teléfono. Lo que depende de eso aparece como "por confirmar".

## 3. Diagnóstico

Prioridad: **P0** impide cumplir la finalidad; **P1** enseña mal o falla con frecuencia; **P2** calidad o publicación.

### 3.1 Voz

| ID | Prioridad | Problema | Evidencia |
|---|---|---|---|
| D1 | P0, por confirmar | En Android la app probablemente queda sin voz ni reconocimiento. Usa la Web Speech API, que el WebView de Android no ofrece según la documentación consultada, y no hay plugins nativos. Si falta la API, `speakText` termina en silencio. | `src/utils/audio.ts:382-385` y `656-663`; `android/app/src/main/assets/capacitor.plugins.json` es `[]` |
| D2 | P1 | La voz chilena está en tercer lugar, detrás de las de México, Estados Unidos y Colombia. | `src/utils/audio.ts:311-344` |
| D3 | P1 | El idioma se fija en `es-419` incluso si se eligió otra voz. | `src/utils/audio.ts:396,399,577,580` |
| D4 | P1 | La R suave aislada no se puede enseñar así. En español, una R inicial suena fuerte, por lo que "ra" suena como en "rana" y no como en "pera". | `src/data/silabarioData.ts:355-375`; `src/utils/audio.ts:453-454` |
| D5 | P1 | Las cadenas de voz no se cancelan. Al interrumpir una sílaba, su `onend` u `onerror` lanza la siguiente, que corta el audio nuevo. | `src/utils/audio.ts:411-417,591-597,617-637`; `VocalesModule.tsx:18-29`; `SilabarioModule.tsx:46-57,75-89` |
| D6 | P1 | Los temporizadores no se limpian. Pueden cortar la felicitación o hablar después de cambiar de sección. | `FlashcardsModule.tsx:148`; `RetoRModule.tsx:79,93,106`; `QuizModule.tsx:47,85,92`; `TocaYRepiteModule.tsx:78` |
| D7 | P1 | Al abrir el minijuego, la primera pregunta corta la guía hablada de la sección. | `Navigation.tsx:92-96`; `QuizModule.tsx:47-54` |
| D8 | P2 | El botón de silencio apaga los efectos, pero no la voz. | `Header.tsx:12-16` |
| D9 | P2 | `silabasVoz` se ignora en Tarjetas y en Toca y Repite. | `FlashcardsModule.tsx:242`; `TocaYRepiteModule.tsx:237` |

### 3.2 Reconocimiento de voz

| ID | Prioridad | Problema | Evidencia |
|---|---|---|---|
| D10 | P0 | Una sola letra puede contar como palabra perfecta: si se reconoce "a", "mamá" es correcta, porque `cleanTarget.includes(cleanSpoken)`. | `src/utils/audio.ts:685` |
| D11 | P0 | Convierte L y D en R. "Pela" por "pera" o "pero" por "perro" cuenta como acierto, con estrella y confeti, justo en lo que la app quiere enseñar. | `src/utils/audio.ts:694-711` |
| D12 | P1 | Ese caso trae un mensaje matizado, pero la pantalla lo reemplaza por una felicitación general. | `TocaYRepiteModule.tsx:140-150` |
| D13 | P1 | No normaliza tildes ni signos: "pajaro" no coincide con "pájaro". | `src/utils/audio.ts:672-673` |
| D14 | P1 | La sesión del micrófono no se cancela al cambiar de palabra o salir. Puede evaluar la palabra anterior. | `TocaYRepiteModule.tsx:40,64-81,171-172` |
| D15 | P1 | No detiene la voz antes de escuchar, así que el micrófono puede captar a la propia app. `stopSpeaking` existe y nadie la usa. | `TocaYRepiteModule.tsx:83-172`; `src/utils/audio.ts:602` |
| D16 | P1 | Escucha en `es-419`, no en `es-CL`. | `TocaYRepiteModule.tsx:125` |
| D17 | P2 | Casi todos los errores muestran "No escuché tu vocecita", aunque falle la red o el idioma. | `TocaYRepiteModule.tsx:158-165` |
| D18 | P2 | Lee en voz alta lo que creyó oír. Un error puede hacer que diga algo inapropiado a un niño. | `src/utils/audio.ts:717`; `TocaYRepiteModule.tsx:153-154` |

**Límite importante:** un reconocedor general adivina palabras; no mide articulación. No puede diagnosticar ni confirmar que una R esté bien pronunciada.

### 3.3 Contenido

| ID | Prioridad | Problema | Evidencia |
|---|---|---|---|
| D19 | P1 | Hay tres palabras sin R en los ejercicios de R: Zapato, Bocina y Chingue. | `palabrasRSuave.ts:186,537`; `palabrasRFuerte.ts:670` |
| D20 | P1 | La etapa "R suave, un golpe" mezcla R entre vocales, grupos (tren) y R al final de sílaba (barco). Además empieza por "Árbol". | `RetoRModule.tsx:41-43`; lista en T31 |
| D21 | P1 | "Estrella" figura sin R. | `palabrasVocalesConsonantes.ts:109` |
| D22 | P1 | Dos palabras están mal separadas: Go-rri-ón (es Go-rrión) y Chu-cao (es Chu-ca-o). | `palabrasRFuerte.ts:631`; `palabrasChile.ts:394` |
| D23 | P1 | El silabario tiene ejemplos que no corresponden: "do" con Delfín, "che" con Chupete, "ñi" con Piña y varios más. | `silabarioData.ts:174,422,473`; tabla en T32 |
| D24 | P1 | El consejo de la T pide poner la lengua entre los dientes, lo que enseña una articulación interdental. En español es detrás de los dientes de arriba. | `silabarioData.ts:109` |
| D25 | P1 | Usa palabras ajenas al habla infantil chilena: Elote, Zumo, Camarero, "canchita de maíz", Urso. | `silabarioData.ts:58,524,674,775`; `palabrasRSuave.ts:524` |
| D26 | P1 | "Muevo el dedo índice para decir que sí": ese gesto significa no. | `palabrasVocalesConsonantes.ts:756` |
| D27 | P1 | Hay 26 emojis compartidos por varias palabras. El minijuego solo compara el `id` y puede mostrar dos dibujos iguales con una sola respuesta válida. | `QuizModule.tsx:31-38`; sapo y rana, mesa y silla, huemul y pudú |
| D28 | P2 | Algunos dibujos no representan la palabra: Reja ⛩️, Cuna 🪅, Machi 🌲, Luche 🪨, Carreta 🛒. | `palabrasRFuerte.ts:160,436`; `palabrasVocalesConsonantes.ts:959`; `palabrasChile.ts:407,420` |
| D29 | P2 | El pie de página promete "añañuca", pero no está en el diccionario. Tampoco "guagua". Las oraciones de ambas quedaron huérfanas. | `src/App.tsx:97`; `diccionario.ts:18,73` |
| D30 | P2 | "¡Seco!" se repite en siete archivos de la app en uso y no concuerda con una niña. "Hablar bacán" suena forzado y "amiguito" excluye. | `Header.tsx:20`; `diccionario.ts:177`; `src/utils/audio.ts:690` |

### 3.4 Experiencia, privacidad y publicación

| ID | Prioridad | Problema | Evidencia |
|---|---|---|---|
| D31 | P1 | Solo se guardan las estrellas. Se pierden palabras aprendidas, vocales, letras y praxias. | `src/App.tsx:16-27`; `FlashcardsModule.tsx:26`; `RetoRModule.tsx:15` |
| D32 | P2 | Se ganan estrellas ilimitadas tocando el mismo botón. | `TocaYRepiteModule.tsx:179-192`; `RetoRModule.tsx:65-111` |
| D33 | P2 | La pantalla exige leer mucho y el zoom está bloqueado. | `FlashcardsModule.tsx:189-412`; `index.html:5` |
| D34 | P2 | Los textos con `hidden xs:` nunca aparecen: Tailwind 4 no trae el punto `xs` y no se definió. | `Header.tsx:45`; `RetoRModule.tsx:134,151,168`; `src/index.css` |
| D35 | P2 | Tarjetas no usa `renderApoyoVisual`: una imagen se mostraría como ruta de texto. | `FlashcardsModule.tsx:12-20,193,200,307,439` |
| D36 | P1 | No hay aviso ni autorización de un adulto antes de usar el micrófono, y el reconocimiento puede enviar la voz a terceros. | `TocaYRepiteModule.tsx:83-172` |
| D37 | P1 | Android apunta a API 34. Google Play exige API 36 a las apps nuevas desde el 31-08-2026. | `android/variables.gradle:3-4` |
| D38 | P1, por confirmar | Capacitor 6 convive con AGP 9.4.1 y Gradle 9.6, posteriores a esa versión. `proguard-android.txt` también puede fallar en AGP 9. | `android/build.gradle`; `android/app/build.gradle`; `gradle-wrapper.properties` |
| D39 | P2 | `ExportSingleHtmlModal.tsx` (870 líneas) no se usa y duplica datos y lógica. | Ningún archivo lo importa |
| D40 | P2 | README y metadatos piden una clave de Gemini que no se usa. Sobran dependencias. | `README.md`; `metadata.json`; `package.json` |
| D41 | P2 | Las fuentes se bajan de Google, así que sin internet cambia el diseño. | `index.html:12-14` |
| D42 | P2 | "Enfoque terapéutico" es una promesa de salud sin respaldo documentado en el proyecto. | `src/App.tsx:97` |

## 4. Reglas para la IA ejecutora

### Entorno

- Trabaja solo en `habla-y-juega-chile`. No toques la carpeta hermana `habla-y-juega-chile - lite`.
- `node_modules` se instaló en Windows y WSL no tiene Node. Ejecuta `npm` desde **PowerShell en Windows**. No ejecutes `npm install` desde WSL: mezclaría binarios.
- Usa `npm` y `package-lock.json`. No actualices `bun.lock`.

### Forma de trabajo

- Sigue el orden de la sección 5. Marca `[x]` solo tras cumplir el criterio de aceptación.
- Después de cada tarea ejecuta `npm run lint`, `npm test` (desde T02) y `npm run build`.
- Haz cambios pequeños. No mezcles refactorización con contenido.
- Si algo no se puede probar (sin teléfono, por ejemplo), deja la casilla sin marcar y anótalo en la sección 9.
- Tras cambiar `src/`, actualiza el grafo desde WSL, en la raíz: `GRAPHIFY_OUT="$PWD/graphify-out" graphify update src`

### No cambiar

- `com.hablajuega.chile`: identifica la app en Google Play.
- La clave `habla_chile_estrellas` y los `id` de palabras existentes: el progreso depende de ellos.
- La mascota Rocío, la paleta, las seis secciones y el avance praxias → R suave → R fuerte.
- El bloque HMR de `vite.config.ts`.
- `dist/`, `android/app/src/main/assets/public/` y `graphify-out/` a mano: se generan.
- `fonetizarSilabaParaVoz`, salvo que una prueba demuestre un error: evita que "na" se lea "sodio".
- No agregues anuncios, analítica, cuentas ni compras.
- No guardes ni subas grabaciones de niños.
- No escribas contraseñas, claves ni el keystore en el proyecto.

### Decisiones del dueño

Aplica el valor recomendado, salvo que el dueño indique otro.

| Decisión | Recomendado | Consecuencia |
|---|---|---|
| Origen del audio | Voz humana chilena con autorización escrita | Mejor modelo y única opción fiable para la R suave aislada |
| Audio provisional | Voz del dispositivo, prefiriendo `es-CL` | Permite avanzar, pero el acento depende del aparato |
| Alternativa | Generar audios con una voz `es-CL`, como Catalina o Lorenzo de Azure | Exige cuenta, revisar licencia y validar cada sílaba |
| Público | 3 a 6 años con un adulto; diseño centrado en 4 | La RR se presenta como juego, no como meta exigible |

## 5. Tareas

Las fases agrupan por tema. **Ejecuta en este orden**, que respeta prioridad y dependencias:

T01 → T02 → T10 → T11 → T12 → T20 → T31 → T32 → T13 → T14 → T21 → T22 → T34 → T35 → T33 → T15 → T41 → T42 → T43 → T51 → T52 → T53 → T61 → T62

Si T13 o T14 se bloquean por falta de Android Studio o de teléfono, sigue con las tareas que no dependan de ellas. T61 debe terminar antes de publicar para el público general; la prueba interna de T53 puede ir antes.

### Fase 0. Base segura

- [x] **T01. Respaldo y línea base** · Depende de: nada
  - **Hacer:** comprueba con `git status` que no haya cambios pendientes ajenos y crea una rama de trabajo desde `main`. No hagas `push` ni mezcles a `main` sin permiso del dueño. Anota en la sección 9 el resultado de `npm run lint` y `npm run build`.
  - **Aceptación:** la rama de trabajo existe, se puede volver a `bcae049` y ambos comandos terminan bien.

- [x] **T02. Pruebas automáticas** · Depende de: T01
  - **Archivos:** `package.json`, `src/data/contenido.test.ts`, `src/utils/audio.test.ts`.
  - **Hacer:** instala `vitest` como dependencia de desarrollo y agrega `"test": "vitest run"`. Comprueba en los datos: `id` únicos; sílabas que reconstruyen la palabra; campos obligatorios; `tipoR` coherente con la escritura.
  - **Aceptación:** `npm test` corre. Las pruebas de D19 a D22 fallan antes de T31 y pasan después. Mientras tanto, márcalas con `it.fails`.

### Fase 1. Que se oiga

- [ ] **T10. Confirmar la voz en Android** · Depende de: T01
  - **Hacer:** en un teléfono real, inspecciona la app desde `chrome://inspect` y evalúa `'speechSynthesis' in window`, `speechSynthesis?.getVoices().map(v => v.lang)` y `'webkitSpeechRecognition' in window`. Prueba también si se oye.
  - **Aceptación:** resultados, modelo y versión de WebView anotados en la sección 9. Si funciona, D1 baja a P1, pero T14 se mantiene para tener un comportamiento predecible.

- [x] **T11. Voz cancelable** · Depende de: T02 · Corrige D5, D6, D7, D8
  - **Archivos:** `src/utils/audio.ts` y los seis módulos de `src/components/`.
  - **Hacer:**
    1. Mantén las firmas de `speakText`, `speakSyllable` y `speakWordSlow` para limitar los cambios.
    2. Usa un número de sesión. Cada reproducción nueva o `stopSpeaking()` lo aumenta. Un evento o temporizador de una sesión anterior no hace nada.
    3. Separa dos avisos: `onEnd`, solo al terminar bien, para encadenar; y `onSettled`, una vez en todos los casos (fin, error o cancelación), para apagar botones activos.
    4. Crea `speakSequence(partes, opciones)` y úsala en Vocales, Silabario y Despacito.
    5. Reemplaza las esperas fijas de 1100 a 2500 ms por el fin real de la frase, con un tiempo máximo de seguridad.
    6. Al cambiar de sección o desmontar, llama a `stopSpeaking()` y limpia temporizadores. El minijuego espera a que termine la guía.
    7. El silencio detiene y bloquea también la voz. La secuencia debe avanzar igual, sin quedar pegada.
  - **Aceptación:** al tocar Despacito y enseguida otra palabra, solo se oye la nueva. Al salir del minijuego tras acertar no se oye nada de esa sección. Las felicitaciones no se cortan.
  - **Prueba:** simula `speechSynthesis` y verifica cancelación, error, silencio y doble toque.

- [x] **T12. Prioridad chilena** · Depende de: T11 · Corrige D2, D3
  - **Archivo:** `src/utils/audio.ts`.
  - **Hacer:** ordena las voces así: `es-CL`; otras latinoamericanas (`es-419`, `es-US`, `es-MX`, `es-CO`, `es-AR`, `es-PE`); `es-ES`; cualquier otra en español. Dentro de cada grupo, prefiere las naturales. Compara el código completo, normalizando `_` y `-`, en vez de buscar "CO" o "US" dentro del texto. Usa `utterance.lang = voice.lang`; sin voz, usa `es-CL`.
  - **Aceptación:** con voces `es-MX` natural y `es-CL` estándar elige `es-CL`; sin chilena elige una latinoamericana; nunca elige una en inglés.
  - **Riesgo:** la voz chilena de un equipo puede ser peor. Compárala de oído y anótalo.

- [ ] **T13. Actualizar Capacitor y Android** · Depende de: T01 · Corrige D37, D38
  - **Archivos:** `package.json`, `package-lock.json`, `android/`.
  - **Hacer:** sigue las guías oficiales versión por versión hasta Capacitor 9. Lleva `core`, `cli` y `android` a la misma versión mayor. Según la guía, la 9 pide Node 24, `minSdk 26` y SDK 37. Usa las versiones de AGP y Gradle que indique. Si `proguard-android.txt` falla, cambia a `proguard-android-optimize.txt`.
  - **Aceptación:** `npx cap doctor` no muestra errores, `npm run android:sync` termina bien y Android Studio genera una versión de prueba que abre en un teléfono.
  - **Riesgo:** `minSdk 26` deja fuera Android 7.1 y anteriores. Avisa al dueño. Haz esta tarea aislada para poder revertirla.

- [ ] **T14. Voz y reconocimiento nativos** · Depende de: T10, T11, T12, T13 · Corrige D1
  - **Archivos:** `package.json`, `src/utils/voz/`, `src/utils/audio.ts`, `AndroidManifest.xml`.
  - **Hacer:** instala `@capacitor-community/text-to-speech` y `@capacitor-community/speech-recognition` en la misma versión mayor que Capacitor. Crea una interfaz común con una versión web y otra nativa, y elige con `Capacitor.isNativePlatform()`. Agrega al manifiesto las consultas (`queries`) que pida cada plugin. Si no hay motor de voz, muestra un aviso para el adulto; no falles en silencio.
  - **Aceptación:** en un teléfono real, sin Chrome abierto, las seis secciones hablan. El micrófono pide permiso y devuelve texto. En navegador todo sigue igual.
  - **Prueba:** con internet, sin internet, permiso negado y motor de voz desactivado.

- [ ] **T15. Audios chilenos** · Depende de: T11, T31, T32, T35 · Corrige D4, D9
  - **Archivos:** `public/audio/`, `src/data/audios.ts`, `src/utils/audio.ts`, `docs/guion-grabacion.md`.
  - **Hacer:**
    1. Genera el guion desde los datos: sílabas únicas, palabras, frases fijas y, al final, oraciones.
    2. Define un registro `clave → archivo`, por ejemplo `silaba:ra:suave`, `silaba:rra`, `palabra:palta`.
    3. Reproduce primero el audio grabado. Si falta o falla, usa la voz del dispositivo.
    4. La R suave aislada se graba como un solo golpe. Mientras no exista, reproduce "ara", "are", "ari", "aro", "aru", o la palabra completa. Nunca "ra" sintetizado.
    5. Pasa siempre `silabasVoz` y el tipo de R al reproducir sílabas.
    6. Pauta de voz: adulto chileno, clara y cálida, sin exagerar. Conserva las S finales y las D, sin sonar española. `ch` como en "leche", no "sh"; `ll` igual que `y`; `z` igual que `s`.
  - **Aceptación:** una persona chilena distingue "pera" y "perro" también por sílabas. Si se borra un audio, la app sigue hablando.
  - **Bloqueo:** las grabaciones dependen del dueño. Deja listos el guion, el registro y el respaldo aunque falten.

### Fase 2. Que escuche con honestidad

- [x] **T20. Nueva evaluación** · Depende de: T02 · Corrige D10, D11, D13, D18
  - **Archivos:** `src/utils/evaluarPalabra.ts`, su prueba y `src/utils/audio.ts`.
  - **Hacer:**
    1. Normaliza mayúsculas, signos y tildes, y **conserva la Ñ**.
    2. Compara palabras completas, no fragmentos. Acepta "la palta" para "palta".
    3. Iguala lo que en Chile suena igual: b/v, s/z/c ante e-i, ll/y y h muda.
    4. Devuelve `correcta`, `casi`, `distinta` o `no_escuchada`.
    5. Los cambios r/l, r/d y rr/r son `casi`, nunca `correcta`.
    6. No leas en voz alta el texto reconocido. En pantalla, muéstralo solo si es `correcta`.
  - **Aceptación:** pasan estos casos.

| Esperada | Reconocida | Resultado |
|---|---|---|
| Mamá | a | distinta |
| Pájaro | pajaro | correcta |
| Palta | la palta | correcta |
| Zapato | sapato | correcta |
| Hallulla | ayuya | correcta |
| Pera | pela | casi |
| Perro | pero | casi |
| Sol | solo | distinta |
| Uña | una | distinta |
| Palta | (vacío) | no_escuchada |

- [x] **T21. Sesión del micrófono** · Depende de: T11, T20 · Corrige D12, D14, D15, D16, D17
  - **Archivos:** `src/hooks/useReconocimiento.ts`, `TocaYRepiteModule.tsx`.
  - **Hacer:** antes de escuchar, detén la voz. Usa `es-CL` y, solo si el idioma no está disponible, `es-419`. Pide varias alternativas y usa la mejor coincidencia. Cancela al cambiar de palabra, salir u ocultar la app. Ignora resultados de sesiones anteriores. Separa los mensajes por permiso, falta de red, silencio e idioma.
  - **Respuesta:** `correcta` da estrella. `casi` y `distinta` repiten el modelo con calma, sin decir "mal". Al segundo intento, da una estrella "por practicar", con un mensaje distinto al de acierto.
  - **Aceptación:** al cambiar de palabra mientras escucha, no se asigna estrella a la nueva. Cada error muestra su mensaje.

- [x] **T22. Autorización de un adulto** · Depende de: T21 · Corrige D36
  - **Archivos:** `src/components/PermisoAdulto.tsx`, `TocaYRepiteModule.tsx`, `docs/privacidad.md`.
  - **Hacer:** antes del primer uso, muestra a un adulto qué se escucha, para qué y que el servicio de voz del dispositivo puede procesarlo fuera del teléfono. Incluye una barrera simple para adultos, y las opciones "Permitir" y "Jugar sin micrófono". Permite cambiar la decisión después. Sin micrófono, todo debe seguir siendo jugable.
  - **Aceptación:** el sistema no pide el permiso antes de la autorización. La app no guarda audio ni transcripciones.
  - **Legal:** revisa la Ley 19.628 y la vigencia de la Ley 21.719. Las fuentes consultadas se contradicen: algunas indican el 01-12-2026 y otra, un aplazamiento al 15-10-2027 por la Ley 21.855. Confírmalo en la Biblioteca del Congreso Nacional.

### Fase 3. Contenido correcto y chileno

- [x] **T31. Clasificar bien la R** · Depende de: T02 · Corrige D19 a D22
  - **Archivos:** `src/types.ts`, `src/data/palabras*.ts`, `FlashcardsModule.tsx`, `RetoRModule.tsx`.
  - **Hacer:** amplía `TipoR` a `'suave' | 'fuerte' | 'traba' | 'final' | 'no'`.
    - **traba (14):** Estrella, Bruja, Brazo, Princesa, Dragón, Frambuesa, Grillo, Tren, Ostras, Trompeta, Cruz, Frutilla, Quiltro, Trompo.
    - **final (10):** Árbol, Invierno, Unicornio, Tortuga, Flor, Barco, Cuaderno, Picaflor, Cóndor, Charquicán.
    - **no:** Zapato y Bocina pasan a `vocales_consonantes`; Chingue pasa a `chile` (su `id` es `zorrillo`; no lo cambies). Corrige también su `fonemaDestacado`, `categoriaNombre` y el prefijo "R Suave" de su descripción.
    - Agrega la categoría `r_traba`, con el nombre visible "R con amigas (tr, br, fr)", y mueve ahí las diez palabras de ese tipo que hoy están en `r_suave`.
    - En el Reto de la R, filtra solo por `tipoR`. Ordena la R suave de fácil a difícil: dos sílabas primero (Pera, Loro, Toro, Aro, Cara).
    - Estas cuentas son previas a T32 y T35, que retiran Camarero y agregan 12 palabras.
    - Corrige las sílabas: `['Go','rrión']` y `['Chu','ca','o']`.
    - Actualiza la etiqueta de Tarjetas, que hoy trata todo lo que no es suave como fuerte.
  - **Aceptación:** con 218 palabras, la cuenta es 48 suaves, 53 fuertes, 14 con traba, 10 finales y 93 sin R. La primera palabra de la etapa 2 es Pera.

- [x] **T32. Corregir textos y silabario** · Depende de: T02 · Corrige D23 a D26
  - **Archivos:** `silabarioData.ts`, `palabrasRSuave.ts`, `palabrasVocalesConsonantes.ts`, `SilabarioModule.tsx`.

| Lugar | Actual | Cambio |
|---|---|---|
| P, línea 58 | canchita de maíz | "¡P! Como las cabritas cuando saltan en la olla." |
| T, línea 109 | lengua entre los dientes | "Toca con la punta de la lengua detrás de los dientes de arriba y suelta el aire." |
| D, línea 159 | hazla vibrar | "Toca suavecito detrás de los dientes de arriba y usa tu voz." |
| do, 174 | Delfín | Dominó |
| che, 422 | Chupete 🍼 | Leche 🥛 |
| ñi, 473 | Piña | Meñique |
| el, 524 | Elote | Elfo 🧝 |
| er, 525 | Erizo | cambia la sílaba a `em`: Empanada 🥟 |
| im, 574 | Imán | Impresora 🖨️ |
| ir, 575 | Iris | cambia la sílaba a `iz`: Izquierda ⬅️ |
| ol, 622 | Ola | Olfato 👃 |
| or, 625 | Oruga | Orca |
| un, 673 | Uno | Untar |
| ur, 674 | Urso | quitar: no es una palabra del español |
| Q, 648-650 | Qué, Quimera, Querubín | Quiltro (`qui`) y Queque (`que`), sin sílabas repetidas |
| X, 721-725 | Xantina, Xoloitzcuintle, Xul | enseñar la X con Taxi, Saxofón y Xilófono |
| W y K | Wushu, Web, Kéfir, Kung-fu | quitar los poco útiles a los 4 años |
| zu, 775 | Zumo | Zurdo |
| Camarero | `palabrasRSuave.ts:524` | Retirar la palabra (en Chile se dice garzón). T35 suma Enfermera con un `id` nuevo; no reutilices `camarero`. |
| Dedo | `palabrasVocalesConsonantes.ts:756` | "Con mi dedo toco la puntita de mi nariz." |
| Lápiz | dibujo un lindo dibujo | "Con mi lápiz pinto un sol amarillo." |

  - **Además:** explica en C y G que cambian de sonido ante E e I. En LL e Y indica que en Chile suenan igual. El título "Sílabas con las 5 vocales" no sirve para vocales, Q, X ni W: hazlo variable. Quita de las descripciones visibles los prefijos "R Suave:", "RR Fuerte:" y "R Traba:".
  - **Aceptación:** cada ejemplo del silabario contiene la sílaba que enseña, con las equivalencias de tilde. Una prueba lo verifica. No quedan "Elote", "Zumo", "Urso" ni "canchita".

- [x] **T33. Dibujos claros** · Depende de: T31, T35 · Corrige D27, D28, D35
  - **Archivos:** `src/components/ApoyoVisual.tsx`, los módulos con dibujos, `src/data/` y `public/assets/`.
  - **Hacer:** extrae `renderApoyoVisual` a un componente común y úsalo en todas partes, también en miniaturas y fondo. Reemplaza primero Reja, Cuna, Machi, Luche, Carreta, Rábano, Betarraga, Cochayuyo, Huemul, Pudú y Chinchilla. Para Carreta y Machi hay SVG en `public/assets/` sin usar; revisa el segundo con respeto cultural antes de incorporarlo. Usa imágenes propias o con licencia y anótala.
  - **Minijuego:** exige que las tres opciones tengan dibujos distintos.
  - **Aceptación:** en 1000 preguntas simuladas nunca se repite un dibujo. Ninguna pantalla muestra una ruta como texto.

- [x] **T34. Frases naturales** · Depende de: T11 · Corrige D30
  - **Archivos:** `src/data/frases.ts` y todos los usos de `¡Seco!`.
  - **Hacer:** reúne las frases por situación y evita repetir la anterior. Propuesta:
    - **Saludo:** "¡Hola! Soy Rocío, la ranita. ¿Juguemos a hablar?"
    - **Acierto:** "¡Te pasaste!", "¡Qué bacán!", "¡Buena! Se escuchó clarito.", "¡Eso! Te salió súper bien."
    - **Casi:** "¡Casi, casi! Escucha de nuevo y probemos juntos."
    - **No escuchó:** "No te escuché. Acércate un poquito y probemos otra vez."
    - **Por practicar:** "¡Qué bueno que practicaste! Ganaste una estrella."
    - **Cambio:** "¡Vamos con otra!"
  - **Regla:** máximo un modismo por frase. En instrucciones y consejos de articulación, usa español claro sin modismos.
  - **Aceptación:** ninguna frase supone el género del niño ni usa términos de la lista "Evitar" del glosario.

- [x] **T35. Vocabulario que falta** · Depende de: T31 · Corrige D29
  - **Archivos:** `palabrasChile.ts`, `diccionario.ts`.
  - **Hacer:** agrega, con oración, dibujo y campos completos: Guagua (Gua-gua), Añañuca (A-ña-ñu-ca), Mamadera (Ma-ma-de-ra), Cabritas (Ca-bri-tas), Chinita (Chi-ni-ta), Chancho (Chan-cho), Micro (Mi-cro), Completo (Com-ple-to), Polerón (Po-le-rón), Humita (Hu-mi-ta), Queque (Que-que) y Enfermera (En-fer-me-ra).
  - **Aceptación:** pasan las pruebas de datos y los totales visibles se calculan desde el diccionario, no con "+200" escrito a mano. El total queda en 229 palabras. Actualiza las cuentas de T31.

### Fase 4. Que un niño pueda usarla

- [x] **T41. Guardar el progreso** · Depende de: T31 · Corrige D31, D32
  - **Archivos:** `src/hooks/useProgreso.ts`, `src/App.tsx` y los módulos.
  - **Hacer:** guarda por `id` palabras, vocales, letras y praxias. Conserva las estrellas actuales. Tolera datos dañados. Entrega una estrella por logro nuevo y una por práctica al día en cada ejercicio. Agrega "Borrar progreso" en la zona de adultos.
  - **Aceptación:** al recargar se mantiene todo. Tocar diez veces el mismo botón no da diez estrellas. Quien tenía estrellas las conserva.

- [ ] **T42. Pantallas simples y accesibles** · Depende de: T11, T33 · Corrige D33, D34
  - **Archivos:** los módulos, `index.html`, `src/index.css`.
  - **Hacer:** en Tarjetas deja a la vista dibujo, palabra, sílabas y tres acciones: escuchar, despacito y siguiente. Lleva lo demás a "Más opciones". Define `--breakpoint-xs: 30rem` dentro de `@theme`. Permite el zoom. Revisa el contraste del texto blanco sobre turquesa y rosado. Respeta `prefers-reduced-motion`. Usa botones de 48 px o más. Cambia `lang` a `es-CL`.
  - **Aceptación:** sin desplazarse en una pantalla de 360 × 740 se ven el dibujo y las tres acciones. El contraste del texto normal es de al menos 4,5:1. Se puede usar con teclado y lector de pantalla.

- [ ] **T43. Reto de la R realista** · Depende de: T15, T31 · Corrige D20
  - **Archivos:** `RetoRModule.tsx`, `diccionario.ts`.
  - **Hacer:** mantén las tres etapas y agrega pares para escuchar: pera/perra, caro/carro, coro/corro, pero/perro. Presenta la R fuerte sin exigir resultado y las praxias como juego de movimiento, sin prometer que corrigen la pronunciación. Reemplaza la frase sintetizada "¡Rrrrrrrrr!" (`RetoRModule.tsx`, Juego del Motor) por un audio o por el efecto de motor: un sintetizador puede deletrearla.
  - **Aceptación:** el niño puede avanzar sin producir la RR. Los pares se distinguen al oírlos.
  - **Contexto:** estudios chilenos ubican la R suave cerca de los 4 años y muestran la RR como posterior. Las muestras son pequeñas: valida esto en T61.

### Fase 5. Limpieza y publicación

- [x] **T51. Quitar lo que no se usa** · Depende de: T02 · Corrige D39, D40
  - **Hacer:** elimina `ExportSingleHtmlModal.tsx`; el HTML único se genera con `npm run generate:html`. Tras confirmar que no se usan, quita `@google/genai`, `express`, `@types/express`, `dotenv` y `autoprefixer`. Quita la capacidad de Gemini de `metadata.json`. Cambia el nombre `react-example` por `habla-y-juega-chile`.
  - **Aceptación:** `lint`, `test`, `build` y `generate:html` pasan. El HTML generado abre y habla.
  - **Riesgo:** comprueba que `scripts/generate-html.ts` incluya las imágenes y audios nuevos, o documenta que esa versión usa la voz del dispositivo.

- [ ] **T52. Uso sin internet y textos** · Depende de: T51 · Corrige D41, D42
  - **Hacer:** incluye Fredoka dentro de la app. Reescribe el README en español con requisitos, comandos y arquitectura, sin Gemini. Cambia el pie de página por "Apoyo para practicar el habla jugando. No reemplaza la evaluación de un fonoaudiólogo."
  - **Aceptación:** en modo avión, el teléfono muestra el mismo diseño y la app habla.

- [ ] **T53. Preparar Google Play** · Depende de: T13, T14, T22, T52
  - **Hacer:** prepara la política de privacidad, la sección de seguridad de datos, la clasificación por edad y los requisitos para familias. Revisa `allowBackup`. Aumenta `versionCode` en cada entrega. Confirma en la documentación oficial el nivel de API vigente.
  - **Aceptación:** el paquete `.aab` firmado por el dueño entra a prueba interna sin errores bloqueantes.
  - **Límite:** la IA no crea ni maneja el keystore, no publica y no acepta declaraciones legales.

### Fase 6. Validación con personas

- [ ] **T61. Revisión fonoaudiológica** · Depende de: T15, T31, T32, T43
  - **Hacer:** entrega a un fonoaudiólogo chileno la lista de palabras, consejos, praxias y audios. Registra correcciones.
  - **Aceptación:** existe una revisión firmada o un registro con nombre y fecha. Sin ella, no describas la app como terapéutica.

- [ ] **T62. Prueba con familias** · Depende de: T42, T61
  - **Hacer:** prueba con al menos cinco niños de 3 a 6 años, con autorización de sus adultos y sin grabarlos. Observa si entienden qué tocar, qué voz oyen y cuándo se frustran.
  - **Aceptación:** al menos cuatro completan una tarjeta y una pregunta sin que un adulto lea la pantalla. Los problemas quedan anotados.

## 6. Prueba final

Desde PowerShell, en la raíz:

```powershell
npm ci
npm run lint
npm test
npm run build
npm run preview
npm run android:sync
```

| Prueba | Chrome | Android real |
|---|---|---|
| Las seis secciones hablan | ☐ | ☐ |
| Silencio apaga voz y efectos | ☐ | ☐ |
| Cambiar rápido de palabra y sección no mezcla voces | ☐ | ☐ |
| "Pera" y "perro" se distinguen, también por sílabas | ☐ | ☐ |
| Micrófono permitido, negado y sin internet | ☐ | ☐ |
| "Pela" por "pera" no se celebra como acierto | ☐ | ☐ |
| El minijuego no repite dibujos | ☐ | ☐ |
| Cerrar y abrir conserva el progreso | ☐ | ☐ |
| Modo avión | ☐ | ☐ |

## 7. Riesgos

| Riesgo | Cómo reducirlo |
|---|---|
| No hay voz `es-CL` en muchos equipos | Audios propios y respaldo latinoamericano |
| El reconocimiento falla con voces infantiles | Tono amable, juego sin micrófono y sin diagnósticos |
| Confundir acento con error | No penalizar seseo, yeísmo ni S aspirada |
| La actualización de Android rompe la app | Tarea aislada, respaldo y prueba en teléfono |
| El peso de los audios crece | Formato comprimido y mono; oraciones al final |
| El contenido chileno suena estereotipado | Glosario, regla de un modismo por frase y revisión de personas |

## 8. Glosario chileno

### Cómo usarlo

- El modismo acompaña; la instrucción debe entenderse sin él.
- Usa diminutivos con medida: "pancito" o "despacito", no todos en la misma frase.
- No escribas la pronunciación popular ("pescao", "vamo", "ma o meno"). Tampoco la corrijas como si fuera un trastorno.
- Chile no habla de una sola forma. Evita presentar lo rural, lo santiaguino o lo mapuche como adorno.

### Expresiones

| Expresión | Significado | Cuándo usarla | Ejemplo |
|---|---|---|---|
| Bacán | Muy bueno | Celebración | "¡Qué bacán te quedó!" |
| Te pasaste | Lo hiciste excelente | Logro especial | "¡Te pasaste! Dijiste toda la palabra." |
| ¡Buena! | Bien hecho | Acierto breve | "¡Buena! Vamos con otra." |
| Seco / seca | Muy hábil | Poco; concuerda con la persona | "Eres seca para los rompecabezas." |
| Al tiro | De inmediato | Transiciones, tono familiar | "Volvemos al tiro." |
| Harto / harta | Mucho | Descripciones | "Hay hartas hojas en el patio." |
| Clarito | Con claridad | Pronunciación | "Se escuchó clarito." |
| Un poquito | Una cantidad pequeña | Instrucciones suaves | "Acércate un poquito." |
| Regalón / regalona | Consentido, favorito | Mascotas, objetos, familia | "Mi gato regalón duerme conmigo." |
| Porfa | Por favor | Diálogos informales | "¿Me pasas la pelota, porfa?" |
| Cachar | Entender o darse cuenta | Solo textos para adultos | "¿Cachaste cómo se juega?" |
| Po | Refuerza lo dicho | Solo diálogo oral; no en instrucciones | "¡Ya po, juguemos!" |
| Fome | Aburrido | Cuentos; nunca sobre el niño | "La película estaba fome." |

### Vida diaria

| Palabra | Significado | Contexto | Ejemplo |
|---|---|---|---|
| Guagua | Bebé | Familia | "La guagua duerme en su cuna." |
| Tuto | Sueño; también manta de apego | Hora de dormir | "Tengo tuto." |
| Tata | Abuelo | Familia, según cada casa | "Mi tata riega las plantas." |
| Tía | Educadora, además de pariente | Jardín infantil | "La tía nos leyó un cuento." |
| Jardín | Educación preescolar | Rutina | "Hoy pinté en el jardín." |
| Colación | Merienda | Jardín y recreo | "Traje una manzana de colación." |
| Once | Comida de la tarde | Familia | "Tomamos once con pan y palta." |
| Mamadera | Biberón | Bebés | "La guagua toma su mamadera." |
| Chupete | Objeto que chupan los bebés | Bebés | "Se cayó el chupete." |
| Guata | Barriga, familiar | Cuerpo y juego | "Me duele la guata." |
| Polera | Camiseta | Ropa | "Mi polera es azul." |
| Polerón | Sudadera | Ropa | "Ponte el polerón, hace frío." |
| Chomba | Suéter; más común en algunas familias y zonas | Ropa | "La abuela tejió una chomba." |
| Micro | Autobús urbano | Transporte | "Vamos en micro a la plaza." |
| Bombilla | Pajita para beber | Comida | "Tomo jugo con bombilla." |

### Comida, animales y tradiciones

| Palabra | Significado | Contexto | Ejemplo |
|---|---|---|---|
| Palta | Aguacate | Desayuno y once | "Quiero pan con palta." |
| Choclo | Maíz tierno | Almuerzo | "El choclo es amarillo." |
| Frutilla | Fresa | Fruta | "La frutilla está dulce." |
| Betarraga | Remolacha | Ensalada | "La betarraga es morada." |
| Poroto | Frijol | Almuerzo | "Comimos porotos con riendas." |
| Cabritas | Palomitas de maíz | Cine y cumpleaños | "Las cabritas saltan en la olla." |
| Queque | Bizcocho | Once | "Hicimos un queque de naranja." |
| Manjar | Dulce de leche | Once | "Le puse manjar al pan." |
| Marraqueta | Pan crujiente de dos partes dobles; pan batido en Valparaíso | Once | "La marraqueta está calentita." |
| Hallulla | Pan redondo y plano | Once | "Quiero hallulla con queso." |
| Sopaipilla | Masa frita, a menudo con zapallo | Días de lluvia | "Comimos sopaipillas." |
| Completo | Pan con salchicha y agregados | Cumpleaños | "Mi completo lleva palta." |
| Quiltro | Perro mestizo; con cariño | Animales | "Mi quiltro mueve la cola." |
| Chancho | Cerdo | Animales | "El chancho juega en el barro." |
| Chinita | Mariquita, el insecto | Naturaleza; dale contexto visual | "La chinita tiene puntitos." |
| Volantín | Cometa | Septiembre, parque | "Mi volantín vuela alto." |
| Encumbrar | Elevar el volantín | Juego | "Vamos a encumbrar volantines." |
| Luche | Alga comestible; también rayuela | Aclara siempre cuál | "Saltamos al luche en el patio." |
| Chupalla | Sombrero de paja | Campo, Fiestas Patrias | "El huaso usa chupalla." |

### Sonidos de Chile

| Rasgo | Qué hacer |
|---|---|
| Z y C ante E o I suenan S | Es el modelo correcto. No enseñar la Z española. |
| LL e Y suenan igual | Aceptar ambas. No exigir diferencia. |
| B y V suenan igual | Aceptar ambas. |
| S final aspirada | No penalizarla. El audio modelo la dice con claridad. |
| D suave o ausente en "-ado" | No penalizarla. El audio modelo la conserva. |
| CH pronunciada "sh" | No burlarse ni marcarla como error. El modelo usa CH. |
| TR con sonido local | No tratarla como trastorno. Consultar en T61. |

### Evitar

- Groserías y dobles sentidos, como "weón", "la raja" o "caleta" en frases para niños.
- "Flaite", "cuico", "indio" u otras palabras que clasifiquen o discriminen personas.
- "¡Malo!", "hablas mal" o "eso no se dice así".
- Frases recargadas, como "¡Ya po, cachái que quedó bacán al tiro!".
- Términos ajenos: elote, zumo, aguacate, camarero, palomitas, autobús.

## 9. Registro de ejecución

| Fecha | Tarea | Resultado y pruebas | Pendiente o decisión |
|---|---|---|---|
| 2026-12-26 | T01 | Rama `plan-de-trabajo` desde `bcae049`. `npm run lint` y `npm run build` pasan. | Sin `push` ni mezcla a `main`. |
| 2026-12-26 | T02 | `vitest` instalado. 5 pruebas pasan y 4 (D19-D22) quedan como `it.fails`. | - |
| 2026-12-26 | T10 | No se pudo probar: por `adb` solo hay dos televisores (TCL y SEI, WebView 159). No se instaló nada en ellos. | Falta un teléfono. D1 sigue en P0. |
| 2026-12-26 | T11 | Sesiones cancelables en `src/utils/voz/`, `speakSequence`, `onEnd`/`onSettled`, temporizadores ligados a la sección y silencio que apaga la voz. Verificado con motor y `speechSynthesis` simulados. | Falta comprobarlo de oído en un equipo real. |
| 2026-12-26 | T12 | `es-CL`, luego Latinoamérica, España y resto; naturales primero dentro del grupo. Con pruebas. | Falta comparar de oído la voz chilena con las otras. |
| 2026-12-26 | T20 | `src/utils/evaluarPalabra.ts` con los 10 casos de la tabla. | Resolución: si la alternativa más probable es `casi`, una menos probable no la convierte en `correcta`. |
| 2026-12-26 | T31 | `TipoR` ampliado, categoría `r_traba`, reto filtrado por `tipoR` y ordenado desde Pera. Cuentas 48/53/14/10/93 verificadas. | - |
| 2026-12-26 | T32 | Textos y silabario corregidos; una prueba verifica los ejemplos. También se cambiaron `ne` (Nieve→Negro) y `ñu` (Ñandú→Ñu), que no contenían la sílaba. | Camarero retirado: quedan 217 palabras hasta T35. |
| 2026-12-26 | T13 | Capacitor 9.2.1 y valores de su plantilla oficial (minSdk 26, SDK 37, AGP 9.4.1, Gradle 9.8.2, R8 en release). `cap doctor` sin errores, `android:sync` bien y `assembleDebug`/`assembleRelease` compilan con JDK 21. | Falta abrir la app en un teléfono. Aviso: `minSdk 26` deja fuera Android 7.1 y anteriores. La release minificada debe probarse. |
| 2026-12-26 | T14 | Plugins 9.x de voz y reconocimiento, versiones web y nativa en `src/utils/voz/`, `queries` en el manifiesto y aviso para el adulto si no hay voz. Compila en debug y release. | Falta probar en un teléfono: con y sin internet, permiso negado y motor de voz desactivado. |
| 2026-12-26 | T21 | `useReconocimiento`: detiene la voz, `es-CL` con respaldo `es-419`, varias alternativas, cancela al cambiar, salir u ocultar, mensajes por tipo de error y estrella por practicar al segundo intento. Cancelación y errores con pruebas. | Falta comprobarlo con un micrófono real. |
| 2026-12-26 | T22 | `PermisoAdulto` con barrera de multiplicación, opciones «Permitir» y «Jugar sin micrófono», cambio posterior y `docs/privacidad.md`. No se guarda audio ni transcripciones. | Ley 21.719: fuentes no oficiales indican vigencia el 15-10-2027 (Ley 21.855). Falta confirmarlo en la BCN. |
| 2026-12-26 | T34 | `src/data/frases.ts` por situación, sin repetir la anterior; una prueba revisa género, términos a evitar y un modismo por frase. Los botones manuales ya no dicen que la app escuchó. | - |
| 2026-12-26 | T35 | Las 12 palabras agregadas; total 229. Los totales en pantalla salen del diccionario. Cuentas de T31: 50 suaves, 53 fuertes, 16 con traba, 10 finales y 100 sin R. | - |
| 2026-12-26 | T33 | `ApoyoVisual` común, 10 SVG propios más la carreta existente, minijuego con dibujos distintos (1000 preguntas simuladas). | Machi usa 🌿 de forma provisoria: el dibujo y `machi-mapuche.svg` requieren revisión cultural. Confirmar la licencia de `carreta-madera.svg` (`docs/imagenes.md`). |
| 2026-12-26 | T15 | Registro en `src/data/audios.ts`, respaldo a la voz del dispositivo, guion en `docs/guion-grabacion.md` (`npm run generate:guion`) y R suave aislada apoyada («ara»), nunca «ra» sintetizado. Con pruebas. | Faltan las grabaciones (dependen del dueño) y la escucha por una persona chilena. |
| 2026-12-26 | T41 | `useProgreso` guarda palabras, vocales, letras y praxias por id, conserva las estrellas, tolera datos dañados, una estrella por logro y por práctica al día, y «Borrar progreso» en «Zona de adultos». Comprobado en Edge (recarga y diez toques). | - |
| 2026-12-26 | T42 | Tarjetas con dibujo, palabra, sílabas y tres acciones; el resto en «Más opciones»; menú compacto; `xs`, zoom, `es-CL`, botones de 48 px y movimiento reducido. En Edge a 360×740 todo visible y `axe-core` sin fallos de contraste ni de nombres. | Falta probar con un lector de pantalla y teclado en un equipo real. |
| 2026-12-26 | T43 | Tres etapas como juego, pares pera/perra, caro/carro, coro/corro y pero/perro, «¡Lo intenté!», sin «¡Rrrrrrrrr!» sintetizado (solo el efecto de motor). Se puede avanzar sin producir la RR. | Falta comprobar de oído que los pares se distinguen (mejor con grabaciones, T15) y validar en T61. |
| 2026-12-26 | T51 | Eliminados `ExportSingleHtmlModal.tsx`, `.env.example`, cinco dependencias y la capacidad de Gemini; nombre `habla-y-juega-chile`. `lint`, `test`, `build` y `generate:html` pasan; el HTML único abre, habla e incrusta los dibujos. | - |
| 2026-12-26 | T52 | Fredoka incluida (`@fontsource/fredoka`), sin peticiones externas en Edge; README en español sin Gemini y nuevo pie de página. El HTML único incrusta las letras. | Falta probar el modo avión en un teléfono (diseño y voz). |
| 2026-12-26 | T53 | `docs/publicacion.md` (seguridad de datos, clasificación, familias, pruebas), resumen de privacidad en «Zona de adultos», `allowBackup="false"` (no se restaura el progreso desde la nube, y la política queda cierta), `versionCode 2` / `1.1`. API: se exige 36 desde el 31-08-2026 y se apunta a 37. APK debug y release (sin firmar) compilan con los cambios actuales. | Keystore, `.aab` firmado y prueba interna: dueño. Falta nombre y contacto del responsable y publicar la política en la web. |
| 2026-12-26 | T61 | No ejecutada: requiere una persona profesional. | Revisar palabras, orden RR, praxias, R suave «ara», TR y edades de la ficha. |
| 2026-12-26 | T62 | No ejecutada: requiere familias y teléfonos. | Puede combinarse con la prueba cerrada de Play. |

## 10. Fuentes para confirmar

- [Requisito de API de Google Play](https://developer.android.com/google/play/requirements/target-sdk)
- [Actualización a Capacitor 9](https://capacitorjs.com/docs/updating/9-0)
- [Compatibilidad de la Web Speech API](https://caniuse.com/speech-recognition) y [discusión de Chromium sobre WebView](https://groups.google.com/a/chromium.org/g/chromium-dev/c/PJaR6Iqd74o) (antigua; por eso existe T10)
- Róticas en niños chilenos: [estudio de 2;0 a 3;11 años](https://revistaschilenas.uchile.cl/handle/2250/144344?show=full), [Región Metropolitana](https://repositorio.uchile.cl/handle/2250/116713) y [nivel socioeconómico bajo](https://repositorio.uchile.cl/handle/2250/130654)
- [Ficha de la Ley 21.719, Biblioteca del Congreso Nacional](https://www.bcn.cl/balance-legislativo/detalle/ficha_LEY_21719_2024-12-13)
- [Voces de Azure, incluidas las chilenas](https://json2video.com/ai-voices/azure/voices/) (sitio de terceros; confirma en Microsoft)
