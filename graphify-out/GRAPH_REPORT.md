# Graph Report - src  (2026-12-26)

## Corpus Check
- Corpus is ~31,600 words - fits in a single context window. You may not need a graph.

## Summary
- 154 nodes · 370 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Diccionario, Tarjetas y Quiz
- App, Cabecera y Navegación
- Interacción de Quiz, Reto R y Silabario
- Voz y Fonetización
- Toca y Repite y Exportación HTML
- Módulo de Vocales
- Sintetizador de Sonidos
- Acciones de Tarjetas
- Datos del Silabario

## God Nodes (most connected - your core abstractions)
1. `speakText()` - 48 edges
2. `speakSyllable()` - 16 edges
3. `SilabarioModule()` - 15 edges
4. `VocalesModule()` - 14 edges
5. `App()` - 13 edges
6. `FlashcardsModule()` - 12 edges
7. `RetoRModule()` - 12 edges
8. `obtenerOracionPalabra()` - 12 edges
9. `Palabra` - 12 edges
10. `TocaYRepiteModule()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `handleMascotClick()` --calls--> `speakText()`  [EXTRACTED]
  components/Header.tsx → utils/audio.ts
- `handleClick()` --calls--> `speakText()`  [EXTRACTED]
  components/Navigation.tsx → utils/audio.ts
- `handleTocarSilaba()` --calls--> `speakSyllable()`  [EXTRACTED]
  components/RetoRModule.tsx → utils/audio.ts
- `handleEscucharPalabra()` --calls--> `speakText()`  [EXTRACTED]
  components/TocaYRepiteModule.tsx → utils/audio.ts
- `handleSiguientePalabra()` --calls--> `speakText()`  [EXTRACTED]
  components/TocaYRepiteModule.tsx → utils/audio.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "Diccionario, Tarjetas y Quiz"
Cohesion: 0.14
Nodes (17): FlashcardsModuleProps, Pregunta, QuizModuleProps, RetoRModuleProps, DICCIONARIO_CHILE, FRASES_CHILENAS_MOTIVACION, ORACIONES_CHILENAS, PRAXIAS_FONOAUDIOLOGICAS (+9 more)

### Community 1 - "App, Cabecera y Navegación"
Cohesion: 0.13
Nodes (14): ExportModalProps, Header(), handleMascotClick(), HeaderProps, ItemMenu, ITEMS_MENU, Navigation(), handleClick() (+6 more)

### Community 2 - "Interacción de Quiz, Reto R y Silabario"
Cohesion: 0.15
Nodes (22): App(), QuizModule(), handleReproducirInstruccion(), handleSeleccionarOpcion(), RetoRModule(), handleCompletarPraxia(), handleCompletarRFuerte(), handleCompletarRSuave() (+14 more)

### Community 3 - "Voz y Fonetización"
Cohesion: 0.13
Nodes (19): handleTocarSilaba(), handlePalabraDespacio(), reproducirSilaba(), handleTocarSilaba(), handleTocarSilaba(), handleTocarSilaba(), cachedVoices, fonetizarSilabaParaVoz() (+11 more)

### Community 4 - "Toca y Repite y Exportación HTML"
Cohesion: 0.15
Nodes (16): ExportSingleHtmlModal(), handleCopy(), handleDownload(), generateSingleFileHtml(), handleEscucharOracion(), handleEscucharOracion(), TocaYRepiteModule(), handleEscucharOracion() (+8 more)

### Community 5 - "Módulo de Vocales"
Cohesion: 0.27
Nodes (11): VocalesModule(), anteriorVocal(), handleCantarTodas(), handleEscucharOracion(), handleMarcarAprendida(), handlePalabraDespacio(), handleReproducirPalabra(), handleReproducirVocal() (+3 more)

### Community 7 - "Acciones de Tarjetas"
Cohesion: 0.33
Nodes (9): FlashcardsModule(), handleAnterior(), handleMarcarAprendida(), handlePalabraAlAzar(), handlePronunciarDespacio(), handleReproducir(), handleSiguiente(), speakWordSlow() (+1 more)

### Community 8 - "Datos del Silabario"
Cohesion: 0.53
Nodes (4): SilabarioModuleProps, LetraSilabario, SilabaItem, SILABARIO_DATA

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `speakText()` connect `Interacción de Quiz, Reto R y Silabario` to `Diccionario, Tarjetas y Quiz`, `App, Cabecera y Navegación`, `Voz y Fonetización`, `Toca y Repite y Exportación HTML`, `Módulo de Vocales`, `Acciones de Tarjetas`, `Datos del Silabario`?**
  _High betweenness centrality (0.371) - this node is a cross-community bridge._
- **Should `Diccionario, Tarjetas y Quiz` be split into smaller, more focused modules?**
  _Cohesion score 0.14022988505747128 - nodes in this community are weakly interconnected._
- **Why does `SoundSynthesizer` connect `Sintetizador de Sonidos` to `Voz y Fonetización`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `App, Cabecera y Navegación` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Why does `speakSyllable()` connect `Voz y Fonetización` to `Diccionario, Tarjetas y Quiz`, `App, Cabecera y Navegación`, `Interacción de Quiz, Reto R y Silabario`, `Toca y Repite y Exportación HTML`, `Acciones de Tarjetas`, `Datos del Silabario`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Voz y Fonetización` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._