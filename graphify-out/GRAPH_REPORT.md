# Graph Report - src  (2026-12-26)

## Corpus Check
- 56 files · ~33,652 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 321 nodes · 849 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ebb7df7c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RetoRModule.tsx
- audio.ts
- speakText
- plataforma.ts
- TocaYRepiteModule.tsx
- VocalesModule.tsx
- Sintetizador de Sonidos
- audio.test.ts
- useProgreso.ts
- secuencia.ts
- evaluarPalabra.ts

## God Nodes (most connected - your core abstractions)
1. `speakText()` - 45 edges
2. `SilabarioModule()` - 19 edges
3. `frase()` - 19 edges
4. `RetoRModule()` - 18 edges
5. `TocaYRepiteModule()` - 18 edges
6. `FlashcardsModule()` - 17 edges
7. `VocalesModule()` - 16 edges
8. `App()` - 15 edges
9. `useProgresoContext()` - 15 edges
10. `Palabra` - 15 edges

## Surprising Connections (you probably didn't know these)
- `handlePronunciarDespacio()` --calls--> `speakWordSlow()`  [EXTRACTED]
  src/components/FlashcardsModule.tsx → src/utils/audio.ts
- `handleClick()` --calls--> `speakText()`  [EXTRACTED]
  src/components/Navigation.tsx → src/utils/audio.ts
- `handleLeerTodasSilabas()` --calls--> `speakSequence()`  [EXTRACTED]
  src/components/SilabarioModule.tsx → src/utils/audio.ts
- `TocaYRepiteModule()` --indirect_call--> `leerDecision()`  [INFERRED]
  src/components/TocaYRepiteModule.tsx → src/utils/permisoMicrofono.ts
- `handleReproducirPalabra()` --calls--> `speakText()`  [EXTRACTED]
  src/components/VocalesModule.tsx → src/utils/audio.ts

## Import Cycles
- None detected.

## Communities (11 total, 1 thin omitted)

### Community 0 - "RetoRModule.tsx"
Cohesion: 0.10
Nodes (24): ApoyoVisual(), esImagen(), ETIQUETAS_R, DICCIONARIO_CHILE, ORACIONES_CHILENAS, PARES_R, PRAXIAS_FONOAUDIOLOGICAS, ordenarRSuave() (+16 more)

### Community 1 - "audio.ts"
Cohesion: 0.08
Nodes (29): AvisoVoz(), HeaderProps, ItemMenu, ITEMS_MENU, Navigation(), handleClick(), NavigationProps, handleTocarSilabaConEjemplo() (+21 more)

### Community 2 - "speakText"
Cohesion: 0.09
Nodes (44): App(), FlashcardsModule(), handleAnterior(), handleEscucharOracion(), handleMarcarAprendida(), handlePalabraAlAzar(), handlePronunciarDespacio(), handleReproducir() (+36 more)

### Community 3 - "plataforma.ts"
Cohesion: 0.08
Nodes (19): anterior, FRASES, Situacion, todas, Escucha, MENSAJES_ERROR, useReconocimiento(), stopSpeaking() (+11 more)

### Community 4 - "TocaYRepiteModule.tsx"
Cohesion: 0.24
Nodes (10): BarreraAdulto(), comprobar(), PermisoAdulto(), PermisoAdultoProps, ZonaAdultos(), useProgresoContext(), DecisionMicrofono, guardarDecision() (+2 more)

### Community 5 - "VocalesModule.tsx"
Cohesion: 0.14
Nodes (24): handleTocarSilaba(), handleTocarSilaba(), handlePalabraDespacio(), handleTocarSilaba(), handleTocarSilaba(), VocalesModule(), anteriorVocal(), handleCantarTodas() (+16 more)

### Community 7 - "audio.test.ts"
Cohesion: 0.07
Nodes (28): motor, conGrabaciones(), respaldo(), soltar(), frase, voz(), codigoIdioma(), elegirVoz() (+20 more)

### Community 8 - "useProgreso.ts"
Cohesion: 0.23
Nodes (15): ContextoProgreso, guardar(), leer(), ProgresoContext, useProgreso(), CLAVE_ESTRELLAS, CLAVE_PROGRESO, diaLocal() (+7 more)

### Community 9 - "secuencia.ts"
Cohesion: 0.27
Nodes (12): Frase, cerrar(), detener(), Motivo, Parte, reproducir(), decir(), resolver() (+4 more)

### Community 10 - "evaluarPalabra.ts"
Cohesion: 0.29
Nodes (9): ARTICULOS, comparar(), Evaluacion, evaluarPalabra(), normalizar(), ORDEN, Resultado, sinDistinguirR() (+1 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `speakText()` connect `speakText` to `RetoRModule.tsx`, `audio.ts`, `TocaYRepiteModule.tsx`, `VocalesModule.tsx`, `audio.test.ts`, `secuencia.ts`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `RetoRModule.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1011764705882353 - nodes in this community are weakly interconnected._
- **Why does `SoundSynthesizer` connect `Sintetizador de Sonidos` to `audio.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `audio.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08478513356562137 - nodes in this community are weakly interconnected._
- **Why does `MotorVoz` connect `audio.test.ts` to `plataforma.ts`, `secuencia.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `speakText` be split into smaller, more focused modules?**
  _Cohesion score 0.08788159111933395 - nodes in this community are weakly interconnected._
- **Should `plataforma.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08408408408408409 - nodes in this community are weakly interconnected._