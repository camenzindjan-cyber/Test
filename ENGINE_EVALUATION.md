# Technische Bewertung – Engine für die Miami-3D-Karte

**Projekt:** Neue Miami-3D-Karte  
**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `project/3d-map-foundation-plan`  
**Status:** Recherche durchgeführt, Engine noch nicht endgültig freigegeben  
**Datum:** 2026-12-15

## 1. Projektanforderungen

Der geplante Kartenbereich umfasst Downtown, Brickell, Bayside, Miami Beach/South Beach/Ocean Drive, Wynwood, Little Havana, Hafen, Küste und Biscayne Bay.

Wichtige Anforderungen sind:
- freie 3D-Kameraführung;
- grosse städtische Geodatenbereiche;
- detaillierte eigene Gebäude- und Dachgeometrien;
- Gelände, Küste und animiertes Wasser;
- Verkehr, Passanten und Tag-/Nachtbeleuchtung;
- Streaming, LOD, Instancing und mobile Performance;
- statisches Hosting und HTML5-/ZIP-Ausgabe.

## 2. Kandidaten

### A. CesiumJS

**Stärken**
- Speziell für geospatiale 3D-Globen und Karten entwickelt.
- Unterstützt 3D Tiles, Photogrammetrie, Punktwolken, Gelände, Bild- und Vektordaten.
- Für grosse geografische Datenmengen und WGS84-Koordinaten ausgelegt.
- Freie Kameraführung und Desktop-/Mobilanwendungen.
- Apache-2.0-Lizenz; Cesium ion ist optional, eigene oder andere Datenquellen sind möglich.

**Grenzen**
- Die Datenbeschaffung, Aufbereitung, Kachelung und Bereitstellung grosser Datensätze bleiben eigene Aufgaben.
- Für lokale Daten ist ein HTTP-Server in der Regel zuverlässiger als `file://`; die offizielle Offline-Anleitung empfiehlt einen lokalen Server.
- Individuelle Stadtobjekte und Animationen benötigen eine saubere eigene Daten- und Szenenarchitektur.

**Eignung:** Sehr guter Kandidat als primäre Engine für eine grossflächige geografische 3D-Karte mit freier Kamera und Streaming.

### B. MapLibre GL JS

**Stärken**
- Speziell für interaktive Webkarten und Vektor-Kacheln entwickelt.
- GPU-beschleunigte Kartendarstellung.
- Unterstützt Globe-Projektion, 3D-Terrain und extrudierte Gebäude.
- Custom Layers können direkt in den Karten-Renderkontext integriert werden.
- BSD-3-Clause-Lizenz.

**Grenzen**
- Kamera und Darstellung bleiben stärker an eine Kartenansicht gebunden als bei einer vollwertigen 3D-Szene.
- Für sehr individuelle Gebäude, Dächer, Fassaden, Effekte und freie 3D-Szenen ist eine zusätzliche Rendering-Schicht erforderlich.
- Custom Layers müssen den gemeinsamen WebGL-Kontext und dessen Wiederherstellung korrekt behandeln.

**Eignung:** Gute Alternative, wenn die Anwendung primär eine interaktive Karte mit 3D-Überlagerungen statt einer frei navigierbaren 3D-Welt sein soll.

### C. Three.js

**Stärken**
- Flexible 3D-Szenen, Meshes, Materialien, Beleuchtung, Schatten und Animationen.
- Sehr gut für eigene Gebäude, Dächer, Fassaden, Fahrzeuge, Vegetation und Wasser.
- WebGL-2-Renderer ist dokumentiert und gepflegt.
- WebGPURenderer kann WebGPU nutzen und auf WebGL 2 zurückfallen.
- MIT-Lizenz.

**Grenzen**
- Keine vollständige Kartenplattform: Koordinatensystem, Kartenprojektion, Geodaten-Kachelung, Terrain-Streaming und geografische Kamera müssten selbst entwickelt oder ergänzt werden.
- WebGPURenderer ist laut offizieller Dokumentation weiterhin experimentell; WebGPU darf nicht vorausgesetzt werden.

**Eignung:** Sehr gut als 3D-Rendering-Schicht oder für eine vollständig selbst entwickelte 3D-Szene, aber allein mit erheblichem Zusatzaufwand für die Geodatenbasis.

## 3. Vergleich

| Kriterium | CesiumJS | MapLibre GL JS | Three.js |
|---|---|---|---|
| Geospatiale 3D-Karte | Sehr gut | Sehr gut | Eigenentwicklung |
| Freie 3D-Kamera | Sehr gut | Kartenorientiert | Sehr gut |
| 3D Tiles / Photogrammetrie | Nativ | Nicht Kernfunktion | Zusatzentwicklung |
| Vektor-Kartenkacheln | Datenquellen / Integrationen | Nativ | Zusatzentwicklung |
| Eigene komplexe Meshes | Möglich | Custom Layer / Zusatzschicht | Sehr gut |
| Gelände | Nativ | Terrainquellen | Eigenentwicklung |
| Animationen / Spezialeffekte | Möglich | Custom Layer | Sehr gut |
| Lizenz | Apache-2.0 | BSD-3-Clause | MIT |
| Statisches Hosting | Ja, mit passenden Assets | Ja | Ja |

## 4. Vorläufige Empfehlung für Miami

**CesiumJS soll als erste Haupt-Engine im Machbarkeitstest geprüft werden.**

Begründung:
- Der Umfang umfasst mehrere Stadtteile und Küstenbereiche, nicht nur eine einzelne kleine Szene.
- Eine freie 3D-Kameraführung ist ausdrücklich gewünscht.
- Terrain, geospatiale Koordinaten und Streaming sind zentrale Anforderungen.
- 3D Tiles ermöglichen eine skalierbare Bereitstellung grosser 3D-Datensätze.

Three.js wird zunächst nicht zusätzlich eingebunden. Eigene Geometrien und Animationen werden zuerst mit den CesiumJS-eigenen Möglichkeiten prototypisch umgesetzt. Eine zusätzliche Three.js-Schicht wird nur dann ergänzt, wenn ein konkreter Funktions- oder Performancebedarf nachgewiesen ist.

MapLibre bleibt Alternative, falls die Tests zeigen, dass eine kartenorientierte Kamera und Vektorkachel-Architektur für die gewünschte Darstellung ausreichen und einfacher zu betreiben sind.

Diese Empfehlung ist noch keine endgültige Architekturfreigabe.

## 5. Machbarkeitstest

Der erste Prototyp soll klein bleiben und folgende Punkte nachweisen:

1. CesiumJS startet in einer eigenständigen HTML-Anwendung.
2. Miami wird mit einem nachvollziehbaren Kartenmittelpunkt angezeigt.
3. Kamera kann frei bewegt, gedreht und gezoomt werden.
4. Ein selbst erzeugtes 3D-Testgebäude mit eigener Geometrie und Material wird platziert.
5. Eine einfache Wasserfläche oder Küstenreferenz wird dargestellt.
6. WebGL-Kontextverlust wird erkannt und verständlich behandelt.
7. Browserstart und Ressourcenladen funktionieren auf Desktop und Smartphone.
8. Ein statischer Build kann auf GitHub Pages bereitgestellt werden.
9. ZIP-Export enthält alle notwendigen Dateien.

Erst nach diesen Prüfungen wird die Engine endgültig festgelegt.

## 6. Export- und Offline-Hinweis

Ein HTML5-ZIP mit `index.html` im Hauptverzeichnis kann auf itch.io über HTTP(S) laufen, wenn alle benötigten Dateien enthalten sind.

Das direkte Öffnen über `file://` ist wegen Browser-Sicherheitsregeln für lokale Module, Worker und Datenzugriffe nicht zuverlässig garantiert. Für lokale Tests wird deshalb zusätzlich ein einfacher lokaler HTTP-Startweg vorgesehen.

Echte Offline-Fähigkeit setzt voraus, dass Terrain-, Bild-, Gebäude- und sonstige Daten lokal mitgeliefert werden dürfen. Datenanbieter und Lizenzen müssen vorab geprüft werden.

## 7. Quellen

- CesiumJS Funktionen und Lizenz: https://cesium.com/platform/cesiumjs
- CesiumJS Offline-Anleitung: https://github.com/CesiumGS/cesium/blob/main/Documentation/OfflineGuide/README.md
- CesiumJS Version und Paketinformationen: https://github.com/CesiumGS/cesium/blob/main/package.json
- MapLibre GL JS Dokumentation: https://maplibre.org/maplibre-gl-js/docs/
- MapLibre CustomLayerInterface: https://maplibre.org/maplibre-gl-js/docs/API/interfaces/CustomLayerInterface/
- MapLibre 3D Terrain: https://maplibre.org/maplibre-gl-js/docs/examples/3d-terrain/
- MapLibre Repository und Lizenz: https://github.com/maplibre/maplibre-gl-js
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer
- Three.js WebGPURenderer: https://threejs.org/manual/pages/webgpurenderer
- Three.js Lizenz: https://threejs.org/license/

## 8. Ergebnisstatus

- Recherche anhand offizieller Dokumentationen und Repositories: durchgeführt.
- Projektstruktur und bestehende Workflows: geprüft.
- Implementierung: keine Engine installiert, kein Anwendungscode geändert.
- Automatische Tests: nicht ausgeführt.
- Browser-Tests: nicht ausgeführt.
- Deployment: nicht eingerichtet.

**Nächster Schritt:** Minimalen CesiumJS-Prototyp mit Miami-Ansicht, freier Kamera und einem selbst erzeugten 3D-Testgebäude erstellen. Erst danach die Engine verbindlich freigeben.
