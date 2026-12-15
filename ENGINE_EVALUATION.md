# Engine-Prüfung – Miami 3D

**Status:** Vorläufige Empfehlung; Freigabe erst nach Prototyp  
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
CesiumJS wird zuerst als Haupt-Engine getestet, weil freie 3D-Kamera, geografische Genauigkeit, Terrain und skalierbares 3D-Tiles-Streaming für Miami zentrale Anforderungen sind.

Eigene Gebäude und Animationen werden zuerst mit CesiumJS-eigenen Möglichkeiten prototypisch umgesetzt. Three.js wird nur ergänzt, wenn ein konkreter Funktions- oder Performancebedarf nachgewiesen ist. MapLibre bleibt Alternative, falls die Kartenansicht statt einer frei navigierbaren 3D-Welt ausreicht.

## Machbarkeitstest
1. CesiumJS startet in einer eigenständigen HTML-Anwendung.
2. Miami wird in einer geografischen Ansicht dargestellt.
3. Kamera kann frei bewegt, gedreht und gezoomt werden.
4. Ein selbst erzeugtes Testgebäude mit eigenem Material wird platziert.
5. WebGL-Fehler und Context-Verlust werden nachvollziehbar behandelt.
6. Desktop- und Smartphone-Verhalten werden geprüft.
7. Statischer Build und ZIP-Struktur werden geprüft.

## Wichtige Risiken
- Datenanbieter, Abdeckung, Aktualität, Attribution, Lizenz und Offline-Rechte separat prüfen.
- Externe Terrain-/Bild-/Gebäudedienste können Internet oder API-Zugang benötigen.
- Lokale file://-Ausführung ist wegen Browser-Sicherheitsregeln nicht garantiert; HTTP-Startweg vorsehen.
- Engine erst nach tatsächlichem Desktop-/Mobiltest endgültig festlegen.

## Quellen
- CesiumJS: https://cesium.com/platform/cesiumjs
- CesiumJS Offline Guide: https://github.com/CesiumGS/cesium/blob/main/Documentation/OfflineGuide/README.md
- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
- MapLibre CustomLayerInterface: https://maplibre.org/maplibre-gl-js/docs/API/interfaces/CustomLayerInterface/
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer
- Three.js WebGPURenderer: https://threejs.org/manual/pages/webgpurenderer

## Nachweis
Recherche durchgeführt. Noch keine Engine installiert, kein Anwendungscode geschrieben, keine automatischen oder Browser-Tests durchgeführt und kein Deployment eingerichtet.
