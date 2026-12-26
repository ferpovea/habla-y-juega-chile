# Graph Report - src  (2026-12-26)

## Corpus Check
- 56 files · ~33,897 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 325 nodes · 842 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5e1d440b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RetoRModule.tsx
- audio.ts
- speakText
- plataforma.ts
- TocaYRepiteModule.tsx
- silabaDe
- Sintetizador de Sonidos
- audio.test.ts
- useProgreso.ts
- App.tsx
- evaluarPalabra.ts

## God Nodes (most connected - your core abstractions)
1. `speakText()` - 45 edges
2. `SilabarioModule()` - 19 edges
3. `frase()` - 19 edges
4. `RetoRModule()` - 18 edges
5. `TocaYRepiteModule()` - 18 edges
6. `FlashcardsModule()` - 17 edges
7. `VocalesModule()` - 16 edges
8. `speakSequence()` - 15 edges
9. `App()` - 15 edges
10. `Palabra` - 15 edges

## Surprising Connections (you probably didn't know these)
- `handleLeerTodasSilabas()` --calls--> `speakSequence()`  [EXTRACTED]
  src/components/SilabarioModule.tsx → src/utils/audio.ts
- `handleClick()` --calls--> `speakText()`  [EXTRACTED]
  src/components/Navigation.tsx → src/utils/audio.ts
- `handlePronunciarDespacio()` --calls--> `speakWordSlow()`  [EXTRACTED]
  src/components/FlashcardsModule.tsx → src/utils/audio.ts
- `TocaYRepiteModule()` --indirect_call--> `leerDecision()`  [INFERRED]
  src/components/TocaYRepiteModule.tsx → src/utils/permisoMicrofono.ts
- `PALABRA_POR_CLAVE` --calls--> `claveFrase()`  [EXTRACTED]
  src/utils/audio.ts → src/utils/voz/claves.ts

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "RetoRModule.tsx"
Cohesion: 0.09
Nodes (20): ORACIONES_CHILENAS, PARES_R, PRAXIAS_FONOAUDIOLOGICAS, ordenarRSuave(), PRIMERAS, PALABRAS_CHILE, PALABRAS_R_FUERTE, PALABRAS_R_SUAVE (+12 more)

### Community 1 - "audio.ts"
Cohesion: 0.08
Nodes (43): handlePalabraDespacio(), handleTocarSilabaConEjemplo(), handlePalabraDespacio(), useReconocimiento(), audioDeTexto(), ConSilabas, fonetizarSilabaParaVoz(), FraseSecuencia (+35 more)

### Community 2 - "speakText"
Cohesion: 0.08
Nodes (49): App(), FlashcardsModule(), handleAnterior(), handleEscucharOracion(), handleMarcarAprendida(), handlePalabraAlAzar(), handlePronunciarDespacio(), handleReproducir() (+41 more)

### Community 3 - "plataforma.ts"
Cohesion: 0.12
Nodes (11): Escucha, esNativa, reconocedor, ErrorEscucha, FalloEscucha, Reconocedor, reconocedorNativo, ERRORES (+3 more)

### Community 4 - "TocaYRepiteModule.tsx"
Cohesion: 0.23
Nodes (10): BarreraAdulto(), comprobar(), PermisoAdulto(), PermisoAdultoProps, ZonaAdultos(), MENSAJES_ERROR, DecisionMicrofono, guardarDecision() (+2 more)

### Community 5 - "silabaDe"
Cohesion: 0.48
Nodes (7): handleTocarSilaba(), handleTocarSilaba(), handleTocarSilaba(), handleTocarSilaba(), handleTocarSilaba(), silabaDe(), speakSyllable()

### Community 7 - "audio.test.ts"
Cohesion: 0.07
Nodes (26): AUDIOS, conGrabaciones(), respaldo(), soltar(), frase, voz(), codigoIdioma(), elegirVoz() (+18 more)

### Community 8 - "useProgreso.ts"
Cohesion: 0.23
Nodes (15): ContextoProgreso, guardar(), leer(), ProgresoContext, useProgreso(), CLAVE_ESTRELLAS, CLAVE_PROGRESO, diaLocal() (+7 more)

### Community 9 - "App.tsx"
Cohesion: 0.12
Nodes (25): ApoyoVisual(), esImagen(), AvisoVoz(), ETIQUETAS_R, Header(), handleMascotClick(), HeaderProps, ItemMenu (+17 more)

### Community 11 - "evaluarPalabra.ts"
Cohesion: 0.29
Nodes (9): ARTICULOS, comparar(), Evaluacion, evaluarPalabra(), normalizar(), ORDEN, Resultado, sinDistinguirR() (+1 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `speakText()` connect `speakText` to `audio.ts`, `TocaYRepiteModule.tsx`, `App.tsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Should `RetoRModule.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `SoundSynthesizer` connect `Sintetizador de Sonidos` to `audio.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `audio.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07673469387755102 - nodes in this community are weakly interconnected._
- **Why does `MotorVoz` connect `audio.test.ts` to `audio.ts`, `plataforma.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `speakText` be split into smaller, more focused modules?**
  _Cohesion score 0.07529411764705882 - nodes in this community are weakly interconnected._
- **Should `plataforma.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._