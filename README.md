# Miami 3D – Prototyp

Eigenständiger technischer Startpunkt für die neue Miami-3D-Karte.

## Aktueller Umfang
- CesiumJS 1.148.1 als vorläufige Engine.
- Miami-Kameraposition und freie Navigation.
- Drei prozedurale Testgebäude.
- WebGL- und Renderfehlerstatus.
- Responsive Grundoberfläche.
- Node-basierte statische Smoke-Tests.
- Separater GitHub-Pages-Workflow nach erfolgreicher CI.

Noch nicht enthalten: echte Gebäude-, Strassen-, Luftbild- oder Höhendaten. Die Engine ist noch nicht endgültig freigegeben.

## Lokal testen
CesiumJS und seine Laufzeitressourcen werden in diesem Prototyp derzeit von der offiziellen Cesium-CDN-Adresse geladen. Daher ist eine Internetverbindung erforderlich.

Wegen Browser-Sicherheitsregeln sollte die Seite über einen lokalen HTTP-Server gestartet werden, nicht durch direktes Öffnen der Datei. Beispiel mit Python:

```bash
python -m http.server 8000
```

Dann im Browser `http://localhost:8000` öffnen.

## Tests
Node.js 22 oder kompatibel:

```bash
npm test
```

Diese Smoke-Tests prüfen HTML-/JavaScript-Struktur. Sie ersetzen keine echten Browser- oder Rendering-Tests.

## Dokumentation
- `PROJECT_PLAN.md`: Projektziele und Phasen.
- `ENGINE_EVALUATION.md`: Engine-Auswahl und Prototyp-Prüfung.
- `DATA_SOURCES.md`: Kandidaten für Geodaten und Lizenzprüfungen.

## Status
Implementiert: erster Engine-Smoke-Prototyp.  
Automatisch getestet: erst nach erfolgreichem GitHub-Actions-Lauf.  
Browser-getestet: noch nicht.  
GitHub Pages: Workflow-Build erfolgreich; Pages-Einstellung muss noch auf GitHub Actions gesetzt werden. Details in `DEPLOYMENT_LOG.md`.
