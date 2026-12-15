# Phase-3-Arbeitsbericht – Steuerung und Benutzeroberfläche

**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `learning/independent-3d-foundation`  
**Ausgangs-Commit:** `771936f3a7828431c78222e282b88693f01d4fa7`

## Ziel
Die neutrale 3D-Lernszene erhält explizite Touch-Zuordnungen, Tastaturbedienung und einen Vollbildschalter. Die bestehende Szene, Gebäude und Menüfunktion bleiben erhalten.

## Geplante Änderungen
- `index.html`: Viewport-Safe-Area, Vollbildschalter, aktualisierte Bedienhinweise.
- `src/main.js`: Touch-Zuordnungen, Pfeiltasten-Panning, Leertaste für Kamera-Reset, Fullscreen API mit CSS-Fallback, Resize bei Rotation und Visual-Viewport-Änderungen.
- `src/style.css`: dynamische Viewport-Höhe und App-Vollbild-Fallback.
- `tests/phase1.test.js`: Regressionstests für Touch-, Tastatur-, Vollbild- und Viewport-Verhalten.

## Plattformgrenze
Wenn iOS Safari die Fullscreen API für das Dokument nicht unterstützt, kann die Anwendung nur einen app-internen Vollbildmodus innerhalb des verfügbaren Safari-Viewports anbieten. Browserleisten lassen sich damit nicht zuverlässig ausblenden.

## Prüfergebnisse
Werden nach Abschluss des GitHub-Actions-Laufs ergänzt. Automatische Tests ersetzen keine manuelle iPhone-Prüfung.

## Sicherheit und Rücksetzung
- Ausschließlich Branch `learning/independent-3d-foundation`.
- `main` bleibt unverändert.
- Keine Übernahme von Code, Assets oder Daten anderer Projekte.
- Rücksetzpunkt: `771936f3a7828431c78222e282b88693f01d4fa7`.
- Kein Merge nach `main`.
