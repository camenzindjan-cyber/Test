# Projektplan – Neue Miami-3D-Karte von Grund auf

**Status:** Geplant – technische Grundlagen in Prüfung  
**Repository:** `camenzindjan-cyber/Test`  
**Arbeitsbranch:** `project/3d-map-foundation-plan`  
**Ziel:** Eine eigenständige 3D-Karte von Miami entwickeln, testen, über GitHub Pages bereitstellen und als HTML5-ZIP auf itch.io veröffentlichen können.

## 1. Projektziel

Wir entwickeln eine neue Miami-3D-Karte von Grund auf. Das Projekt wird unabhängig von bestehenden Miami- oder Kanton-Zug-Builds aufgebaut. Vorhandene Projekte dienen höchstens als fachliche Referenz; deren Quellcode wird nicht ungeprüft übernommen.

GitHub dient als:
- Versionsverwaltung mit getrennten Entwicklungs-Branches und Pull Requests.
- Testumgebung mit GitHub Actions und GitHub-hosted Runnern.
- Hosting für Entwicklungs- und Testversionen über GitHub Pages.
- Ablage für Quellcode, Dokumentation, Testberichte und Build-Artefakte.

Das fertige Produkt soll als eigenständige statische Webanwendung nutzbar und weitergebbar sein.

## 2. Geografischer Umfang

Geplanter Kartenbereich:
- Downtown Miami
- Brickell
- Bayside
- Miami Beach, South Beach und Ocean Drive
- Wynwood
- Little Havana
- Hafen, Küstenbereich und Biscayne Bay

Die genaue Abdeckung, Zoomstufen und Datenauflösung werden anhand verfügbarer Geodaten und deren Lizenzen festgelegt.

## 3. Gewünschte Funktionen

### Karte und 3D-Darstellung
- Detaillierte 3D-Gebäude mit individuellen Dach- und Fassadengeometrien.
- Realistische Strassen, Wege, Küstenlinien und Geländeoberflächen.
- Eigene Materialien und Texturen für 3D-Objekte; nicht ausschliesslich Luftbildtexturen.
- Wasserflächen und animierte Meereswellen.
- Vegetation und Bäume.
- Freie 3D-Kameraführung mit flüssiger Navigation.
- Tag-/Nachtwechsel und passende Beleuchtung.

### Bewegung und Animation
- Fahrende Fahrzeuge.
- Bewegte Passanten, soweit Daten- und Performancebudget dies zulassen.
- Animierte Wasseroberflächen.
- Zeit- und Umgebungsanimationen.

### Performance
- Level of Detail (LOD).
- Chunking und bedarfsgesteuertes Streaming.
- Instancing und Geometrie-Wiederverwendung.
- Caching und kontrollierte Speicherverwaltung.
- Mobile Qualitätsprofile und adaptive Renderauflösung.
- Messung von Ladezeit, FPS und Speicherverbrauch.

## 4. Zielplattformen und Ausgabeformate

### Browser
- Direkt über eine URL aufrufbar.
- Unterstützung aktueller Desktop-Browser.
- Unterstützung von Smartphones und Touch-Eingabe.
- Bedienung am PC mit Maus und Tastatur.

### Lokale Ausführung
- Vollständiges ZIP-Paket mit `index.html` im Hauptverzeichnis.
- Ressourcen werden mit relativen Pfaden eingebunden.
- Keine zwingende Verbindung zu einem eigenen Backend.
- Direkter Start über `file://` wird geprüft, aber nicht vorausgesetzt: Browser-Sicherheitsregeln können lokale Module, Worker und Datenzugriffe blockieren.
- Falls erforderlich, wird ein einfacher lokaler HTTP-Startweg mitgeliefert und dokumentiert.

### itch.io
- Export als HTML5-Browserprojekt.
- ZIP enthält alle erforderlichen Laufzeitdateien.
- Einstiegspunkt ist `index.html` im ZIP-Hauptverzeichnis.
- Das itch.io-Paket wird aus demselben geprüften Build erzeugt wie die GitHub-Pages-Version.

## 5. Technische Architektur

Die Engine wird nicht vor dem Machbarkeitstest endgültig festgelegt.

Zu prüfen:
- CesiumJS als primäre geospatiale 3D-Engine mit freier Kameraführung und Unterstützung für Terrain, 3D Tiles und eigene 3D-Objekte.
- MapLibre GL JS als Karten- und Vektorkachel-Alternative.
- Three.js für individuell erzeugte Geometrie, Materialien und Animationen; entweder als eigenständige 3D-Schicht oder integriert, falls ein konkreter Bedarf nachgewiesen wird.

Geplante modulare Bereiche:
- Karten- und Koordinatensystem.
- Kamera und Steuerung.
- Gelände und Wasser.
- Gebäude, Dächer und Fassaden.
- Strassen, Fahrzeuge und Passanten.
- Vegetation und Materialien.
- Datenimport, Kachelung und Streaming.
- Beleuchtung und Zeitsteuerung.
- Diagnose, Performance und Fehlerbehandlung.
- Build und Export.

## 6. GitHub- und Deployment-Konzept

### Entwicklungsablauf
1. Änderungen in einem eigenen Branch durchführen.
2. Pull Request zur Prüfung verwenden.
3. Automatische CI-Prüfungen ausführen.
4. Browser- und Funktionstests vor einer Freigabe ausführen.
5. Erst nach erfolgreicher Prüfung und ausdrücklicher Freigabe veröffentlichen.

### GitHub Pages
- GitHub Pages dient als Online-Test- und Hosting-Umgebung.
- Deployment erfolgt über einen separaten GitHub-Actions-Workflow.
- Workflow-Berechtigungen werden minimal und explizit festgelegt.
- Für den Pages-Deployment-Workflow sind typischerweise `contents: read`, `pages: write` und `id-token: write` erforderlich.
- Diese Workflow-Token-Berechtigungen sind von den Berechtigungen der GitHub-Verbindung zu unterscheiden.
- Deployment wird erst aktiviert, wenn Build und Prüfungen erfolgreich sind.

### GitHub Actions
- Ausschliesslich GitHub-hosted Runner.
- Keine Self-hosted Runner.
- Keine Tokens, Passwörter oder privaten Schlüssel im Quellcode.
- Keine unnötigen Workflow-Berechtigungen.
- CI und Deployment bleiben getrennte Aufgaben.
- Pull-Request-Workflows erhalten keine unnötigen Veröffentlichungsrechte.

## 7. Teststrategie

- Syntax- und Build-Prüfungen.
- Automatisierte Funktionstests.
- Prüfung der erzeugten Verzeichnis- und ZIP-Struktur.
- Prüfung auf fehlende oder falsch referenzierte Ressourcen.
- Browser-Tests mit Chromium, Firefox und WebKit.
- Desktop- und mobile Darstellung.
- Ladezeit, Speicherverbrauch und Rendering-Performance.
- Kamera-, Terrain-, Gebäude- und Wasserprüfung.
- Prüfung des lokalen Startverhaltens und Dokumentation eventueller Browser-Einschränkungen.

Ein Test gilt nur dann als bestanden, wenn er tatsächlich ausgeführt und sein Ergebnis ausgewertet wurde.

## 8. Entwicklungsphasen

| Phase | Inhalt | Status |
|---|---|---|
| 1 | Projektziele und Anforderungen dokumentieren | Erledigt |
| 2 | 3D-Engine und Build-Werkzeuge vergleichen | In Prüfung |
| 3 | Architektur und Verzeichnisstruktur festlegen | Offen |
| 4 | Minimale 3D-Szene und Kamera implementieren | Offen |
| 5 | Miami-Geodaten-Grundlage integrieren | Offen |
| 6 | Gebäude, Gelände und Wasser aufbauen | Offen |
| 7 | Verkehr, Passanten und Animationen ergänzen | Offen |
| 8 | Mobile Optimierung und Performance-Tests | Offen |
| 9 | CI und GitHub-Pages-Testdeployment einrichten | Offen |
| 10 | HTML5-/ZIP-Export und itch.io-Paket prüfen | Offen |

## 9. Qualitäts- und Sicherheitsregeln

- Vor jeder Änderung Repository, Branches, Dateien und relevante Logs prüfen.
- Keine ungeprüfte Übernahme von Code aus anderen Projekten.
- Keine kosmetischen Versionssprünge oder unbegründeten Umbauten.
- Geänderte Dateien vollständig und nachvollziehbar dokumentieren.
- Fehlerursachen nicht vermuten oder als bestätigt darstellen, solange Nachweise fehlen.
- Keine Änderungen an `main`, keine Merges und keine Veröffentlichungen ohne ausdrückliche Freigabe.
- Rücksetzpunkte über Commit-SHAs dokumentieren.
- Keine unnötigen Abhängigkeiten einführen.
- Datenquellen, Lizenzen, Attribution, Nutzungsbedingungen und Offline-Rechte vor der Nutzung prüfen.
- Projektstatus klar unterscheiden: geplant, implementiert, statisch geprüft, automatisch getestet, browser-getestet, GitHub-getestet und veröffentlicht.

## 10. Abnahmekriterien für die erste lauffähige Version

- Eigenständige 3D-Karte startet im Browser.
- Miami-Kartenbereich wird korrekt dargestellt.
- Kamera ist am PC und per Touch bedienbar.
- Mindestens ein eigenes 3D-Testgebäude wird korrekt gerendert.
- Build ist reproduzierbar.
- GitHub Actions führt die festgelegten Prüfungen erfolgreich aus.
- GitHub Pages stellt die geprüfte Version bereit.
- Vollständiges HTML5-ZIP mit `index.html` im Hauptverzeichnis wird erzeugt.
- ZIP-Struktur und Ressourcenpfade sind geprüft.

Die itch.io-Veröffentlichung bleibt ein separater, zustimmungspflichtiger Schritt.

## 11. Offene Entscheidungen

- Endgültige Engine nach Machbarkeitstest.
- Verlässliche Miami-Gebäude-, Strassen-, Gelände- und Küstendaten samt Lizenz.
- Build-System und minimale Abhängigkeiten.
- Datenkachel- und Streaming-Format.
- Offline-Umfang und Grösse des itch.io-ZIP.
- Zielgeräte und Mindest-Performance.

## 12. Änderungs- und Testprotokoll

Jeder Umsetzungsschritt erhält einen Eintrag mit:
- Datum und Aufgaben-ID;
- Branch und Ausgangs-Commit;
- betroffenen Dateien;
- konkreter Änderung;
- ausgeführten Tests und deren Ergebnissen;
- GitHub-Run-/Job-IDs, falls vorhanden;
- offenen Punkten und Rücksetzpunkt.

---

**Verbindlichkeit:** Dieser Plan beschreibt Ziele und Vorgehen. Er dokumentiert keine bereits implementierten oder getesteten Funktionen. Architektur und Datenquellen werden vor der breiten Implementierung praktisch geprüft.
