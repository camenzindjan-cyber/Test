# Engine-Prüfung – Miami 3D

**Status:** CesiumJS-Prototyp implementiert; Engine-Freigabe weiterhin offen  
**Branch:** project/miami-3d-prototype

## Anforderungen
Miami umfasst mehrere Stadtteile und Küstenbereiche. Zentrale Anforderungen sind grosse Geodatenmengen, freie 3D-Kameraführung, detaillierte eigene Gebäude, Gelände, Wasser, Verkehr, Animationen und mobile Darstellung.

## Kandidaten

### CesiumJS
- Für geospatiale 3D-Globen und Karten entwickelt.
- Unterstützt 3D Tiles, Photogrammetrie, Punktwolken, Terrain, Bild- und Vektordaten.
- Geeignet für grosse geografische Daten und freie Kameraführung.
- Apache-2.0-Lizenz; Cesium ion ist optional.
- Lokale Daten sind meist zuverlässiger über einen HTTP-Server als über file:// zu laden.

### MapLibre GL JS
- GPU-beschleunigte Webkarten und Vektorkacheln.
- Unterstützt Globe-Projektion, 3D-Terrain und extrudierte Gebäude.
- Custom Layers erlauben eigene 3D-Darstellung, teilen sich aber den WebGL-Kontext und erfordern sorgfältige Behandlung von Context-Verlust.
- BSD-3-Clause-Lizenz.
- Kamera bleibt stärker kartenorientiert als in einer vollwertigen 3D-Szene.

### Three.js
- Sehr flexibel für eigene Meshes, Dächer, Fassaden, Materialien, Beleuchtung, Wasser und Animationen.
- MIT-Lizenz.
- Keine vollständige Kartenplattform: Projektion, Geodaten-Kachelung, Terrain-Streaming und geografische Navigation müssten ergänzt werden.
- WebGPURenderer hat WebGL-2-Fallback, ist laut offizieller Dokumentation aber weiterhin experimentell; WebGPU wird nicht vorausgesetzt.

## Vorläufige Empfehlung
CesiumJS wird als erste Haupt-Engine im Machbarkeitstest verwendet, weil freie 3D-Kamera, geografische Genauigkeit, Terrain und skalierbares 3D-Tiles-Streaming für Miami zentrale Anforderungen sind.

Eigene Gebäude und Animationen werden zuerst mit CesiumJS-eigenen Möglichkeiten prototypisch umgesetzt. Three.js wird nur ergänzt, wenn ein konkreter Funktions- oder Performancebedarf nachgewiesen ist. MapLibre bleibt Alternative, falls die Kartenansicht statt einer frei navigierbaren 3D-Welt ausreicht.

## Implementierter Prototyp
- CesiumJS 1.148.1 wird aktuell über die offizielle CDN-Adresse eingebunden.
- Miami-Kameraposition und zwei Kamera-Shortcuts sind vorhanden.
- Drei prozedurale Testgebäude und ein Testzentrum-Marker sind vorhanden.
- Einfache responsive Bedienoberfläche.
- Renderfehler und WebGL-Kontextverlust/-wiederherstellung werden im Code behandelt.
- Noch keine echten Gebäude-, Gelände-, Luftbild- oder Strassendaten.
- Noch keine produktive Offline-Bündelung der Cesium-Laufzeit.

## Testnachweise
- GitHub-CI Run 49664695030, Job 152972459157: erfolgreich.
- JavaScript-Syntaxprüfung und vier statische Smoke-Tests: erfolgreich.
- Pages-Workflow Run 49664824556: Build-Job 152972921151 erfolgreich; statisches Pages-Artefakt hochgeladen.
- Deploy-Job 152973106016: fehlgeschlagen, weil GitHub Pages im Repository noch nicht aktiviert/eingerichtet war. Kein Deployment erfolgt.
- Browser-Tests auf Desktop und Smartphone: noch nicht ausgeführt.
- Engine-Freigabe: offen bis zum tatsächlichen Browser- und Rendering-Test.

## Risiken und nächste Prüfungen
- Datenanbieter, Abdeckung, Aktualität, Attribution, Lizenz und Offline-Rechte separat prüfen.
- Externe Terrain-/Bild-/Gebäudedienste können Internet oder API-Zugang benötigen.
- Lokale file://-Ausführung ist wegen Browser-Sicherheitsregeln nicht garantiert; HTTP-Startweg vorsehen.
- Browser-Tests mit Chromium, Firefox und WebKit durchführen.
- Danach die Engine-Entscheidung bestätigen oder korrigieren.

## Quellen
- CesiumJS: https://cesium.com/platform/cesiumjs
- CesiumJS Offline Guide: https://github.com/CesiumGS/cesium/blob/main/Documentation/OfflineGuide/README.md
- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
- MapLibre CustomLayerInterface: https://maplibre.org/maplibre-gl-js/docs/API/interfaces/CustomLayerInterface/
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer
- Three.js WebGPURenderer: https://threejs.org/manual/pages/webgpurenderer
