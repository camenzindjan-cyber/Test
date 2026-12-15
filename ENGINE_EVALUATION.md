# Technische Bewertung – 3D-Engine und Kartenarchitektur

**Projekt:** Neue browserbasierte 3D-Karte  
**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `project/3d-map-foundation-plan`  
**Status:** Recherche abgeschlossen, Architekturentscheidung vorläufig  
**Datum:** 2026-12-15

## 1. Ausgangslage

Das Ziel ist eine eigenständige 3D-Kartenanwendung mit Geodaten, Gelände, detaillierten eigenen 3D-Objekten, Desktop-/Touch-Steuerung und statischem HTML5-/ZIP-Export.

Die Engine muss nicht nur 3D-Objekte zeichnen, sondern auch grosse geografische Bereiche, Koordinaten, Kartenbewegung und Daten-Streaming sinnvoll unterstützen.

## 2. Bewertete Kandidaten

### A. MapLibre GL JS

**Stärken**
- Speziell für interaktive Webkarten und Vektor-Kacheln entwickelt.
- GPU-beschleunigte Darstellung im Browser.
- Unterstützt Globe-Projektion, 3D-Terrain und extrudierte Gebäude.
- Custom Layers können direkt in den Karten-Renderkontext integriert werden; 3D-Custom-Layers können den Tiefenpuffer gemeinsam nutzen.
- BSD-3-Clause-Lizenz.

**Grenzen**
- Für hochdetaillierte, individuell erzeugte Gebäudemeshes und komplexe 3D-Szenen ist eine zusätzliche 3D-Rendering-Schicht sinnvoll.
- Eigene Custom Layers müssen den gemeinsamen WebGL-Kontext korrekt behandeln, einschliesslich Context-Verlust und Wiederherstellung.
- Kartenstile, Vektor-/Höhenkacheln und Datenanbieter sind separate Abhängigkeiten mit eigenen Nutzungsbedingungen.

**Eignung:** Sehr gut als geografische Karten- und Kamera-Grundlage.

### B. Three.js

**Stärken**
- Flexible 3D-Szenen, Meshes, Materialien, Beleuchtung, Schatten und Animationen.
- Geeignet für vollständig eigene Gebäude-, Dach-, Fassaden- und Geländegeometrie.
- WebGL-2-Renderer ist dokumentiert und weiterhin gepflegt.
- WebGPURenderer kann WebGPU nutzen und auf WebGL 2 zurückfallen.
- MIT-Lizenz.

**Grenzen**
- Keine vollständige Kartenplattform: Koordinatenprojektion, Kartenkacheln, Geodaten-Streaming und geografische Kamera müssen selbst oder über zusätzliche Module umgesetzt werden.
- WebGPURenderer ist laut offizieller Dokumentation weiterhin experimentell; bestimmte ältere Shader- und Postprocessing-Ansätze sind nicht kompatibel.
- Ein reines Three.js-Projekt würde mehr eigene Karteninfrastruktur erfordern.

**Eignung:** Sehr gut für die individuelle 3D-Geometrie und visuelle Darstellung.

### C. CesiumJS

**Stärken**
- Speziell für präzise geospatiale 3D-Globen und Karten entwickelt.
- 3D Tiles, Photogrammetrie, Punktwolken, Gelände, Bild- und Vektordaten.
- Für sehr grosse geografische Datenmengen und WGS84-Globus ausgelegt.
- Desktop und mobile Geräte werden als Zielplattformen genannt.
- Apache-2.0-Lizenz; Cesium ion ist ein optionaler Dienst, nicht die einzige mögliche Datenquelle.

**Grenzen**
- Stärker auf Globus-/Geodaten-Visualisierung ausgerichtet als auf eine vollständig individuell gestaltete lokale 3D-Szene.
- Für lokale Offline-Daten und lokale Browserausführung ist ein HTTP-Server in der Regel zuverlässiger als `file://`; die offizielle Offline-Anleitung empfiehlt für lokale Daten einen lokalen Server.
- Die Datenbeschaffung, Kachelung und Bereitstellung grosser 3D-Tiles-Datensätze bleiben eigene Aufgaben.

**Eignung:** Besonders gut, wenn ein globaler Globus, grosse 3D-Tiles-Datensätze oder Photogrammetrie im Mittelpunkt stehen.

## 3. Vergleich nach Projektanforderungen

| Kriterium | MapLibre GL JS | Three.js | CesiumJS |
|---|---|---|---|
| Interaktive Kartenbasis | Sehr gut | Muss aufgebaut werden | Sehr gut |
| Vektor-Kartenkacheln | Nativ | Zusatzentwicklung | Über Datenquellen/Erweiterungen |
| 3D-Terrain | Nativ über Terrainquellen | Eigene Implementierung | Nativ |
| Eigene komplexe Meshes | Custom Layer / Zusatzschicht | Sehr gut | Möglich, aber nicht primärer Schwerpunkt |
| 3D Tiles / Photogrammetrie | Nicht Kernfunktion | Zusatzimplementierung | Sehr gut |
| Mobile/Web | Ja | Ja, abhängig von Szenenlast | Ja |
| Statisches Hosting | Ja, mit passenden Datenquellen | Ja | Ja, mit passenden Assets |
| Offline-/ZIP-Ausgabe | Mit lokal gebündelten Daten möglich | Mit lokal gebündelten Daten möglich | Möglich, lokale Daten benötigen häufig lokalen HTTP-Server |
| Lizenz | BSD-3-Clause | MIT | Apache-2.0 |

## 4. Vorläufige Architektur-Empfehlung

**Empfehlung zur Prototyp-Prüfung: MapLibre GL JS + Three.js als kombinierte Architektur.**

Aufgabenteilung:
- MapLibre: geografische Karte, Kartenkamera, Koordinatenbezug, Karteninteraktion und Terrain-/Vektordaten-Layer.
- Three.js: eigene Gebäude- und Dachgeometrien, Fassaden, individuelle Materialien, Vegetation und weitere frei gestaltete 3D-Objekte.
- Gemeinsame Custom-Layer-Integration: 3D-Objekte werden mit dem Kartenkoordinatensystem und der Kartenkamera synchronisiert.

Diese Kombination verbindet eine fertige Kartenbasis mit einer flexiblen 3D-Engine. Sie ist eine Empfehlung für einen kleinen Machbarkeitsprototyp, noch keine endgültig bestätigte Architektur.

**CesiumJS bleibt Alternative**, falls der erste Prototyp zeigt, dass globale Koordinatengenauigkeit, grosse 3D-Tiles-Datensätze oder Photogrammetrie wichtiger sind als die maximale Freiheit einer lokal entwickelten 3D-Szene.

Ein reines Three.js-Projekt wird vorerst nicht bevorzugt, weil dann Kartenprojektion, Kachelmanagement, geografische Navigation und Daten-Streaming zusätzlich entwickelt werden müssten.

## 5. Technische Risiken und Prüfaufträge

Vor der endgültigen Engine-Freigabe sind diese Punkte praktisch zu prüfen:

1. MapLibre-Kamera und Three.js-Camera-Matrix korrekt synchronisieren.
2. Tiefenpuffer und Renderreihenfolge zwischen Karten- und 3D-Layern prüfen.
3. WebGL-Kontextverlust und Wiederherstellung behandeln.
4. WebGL-2-Unterstützung in den Zielbrowsern prüfen; WebGPU nicht voraussetzen.
5. Eine kleine 3D-Szene mit eigenem Mesh, Textur und Schatten darstellen.
6. Performance auf einem Desktop und einem Smartphone messen.
7. Build und Assets lokal sowie auf GitHub Pages laden.
8. ZIP-Struktur für itch.io prüfen.
9. Karten-, Höhen- und Gebäudedatenanbieter sowie deren Lizenz, Attribution, Caching und Offline-Rechte separat bewerten.

## 6. Export- und Offline-Hinweis

Ein ZIP mit `index.html` im Hauptverzeichnis ist für itch.io HTML5 geeignet, wenn alle erforderlichen Laufzeitdateien enthalten sind und die Anwendung über HTTP(S) funktioniert.

Das direkte Öffnen von `index.html` über `file://` ist bei modernen Browsern wegen Sicherheitsregeln für ES-Module, Worker und lokale Datenzugriffe nicht zuverlässig garantiert. Daher definieren wir zwei lokale Betriebsarten:
- bevorzugt: vollständig statischer Build, der über einen kleinen lokalen HTTP-Server gestartet wird;
- optional: echter `file://`-Start nur dann, wenn der spätere Build ohne blockierte lokale Ressourcen auskommt und in den Zielbrowsern getestet wurde.

GitHub Pages und itch.io verwenden denselben reproduzierbaren Build. Datenquellen und externe Kachelserver können dennoch eine Internetverbindung benötigen; Offline-Fähigkeit setzt die ausdrückliche Erlaubnis und lokale Mitlieferung der Daten voraus.

## 7. Quellen

- MapLibre GL JS Dokumentation: https://maplibre.org/maplibre-gl-js/docs/
- MapLibre CustomLayerInterface: https://maplibre.org/maplibre-gl-js/docs/API/interfaces/CustomLayerInterface/
- MapLibre 3D Terrain Beispiel: https://maplibre.org/maplibre-gl-js/docs/examples/3d-terrain/
- MapLibre GL JS Repository und BSD-3-Clause-Lizenz: https://github.com/maplibre/maplibre-gl-js
- Three.js WebGLRenderer-Dokumentation: https://threejs.org/docs/pages/WebGLRenderer
- Three.js WebGPURenderer-Dokumentation: https://threejs.org/manual/pages/webgpurenderer
- Three.js MIT-Lizenz: https://threejs.org/license/
- CesiumJS Funktionen und Lizenz: https://cesium.com/platform/cesiumjs
- CesiumJS Offline-Anleitung: https://github.com/CesiumGS/cesium/blob/main/Documentation/OfflineGuide/README.md

## 8. Ergebnis und Status

- Recherche: durchgeführt anhand der offiziellen Dokumentationen und Repositories.
- Statische Projektprüfung: Repository-Struktur und vorhandene Workflows wurden gelesen.
- Implementierung: keine Engine installiert und keine Anwendungscode-Dateien verändert.
- Automatische Tests: für diese Recherche nicht ausgeführt.
- Browser-Tests: nicht ausgeführt.
- GitHub-Deployment: nicht eingerichtet.

**Nächster Schritt:** Eine minimale MapLibre-/Three.js-Probe mit einer Kartenfläche, einem eigenen 3D-Testgebäude und einer Kamera erstellen. Erst nach Desktop-/Mobilprüfung wird die Architektur endgültig festgelegt.
