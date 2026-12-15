# Projektplan – Neue 3D-Karte von Grund auf

**Status:** Geplant  
**Repository:** `camenzindjan-cyber/Test`  
**Arbeitsbranch:** `project/3d-map-foundation-plan`  
**Ziel:** Eine eigenständige, browserbasierte 3D-Kartenanwendung entwickeln, testen, über GitHub Pages bereitstellen und als HTML5-ZIP auf itch.io veröffentlichen können.

## 1. Projektziel

Wir entwickeln eine neue 3D-Karte von Grund auf. Das Projekt soll nicht von einem bestehenden Kanton-Zug-Build oder dessen Architektur abhängig sein.

GitHub dient als:
- Versionsverwaltung mit getrennten Entwicklungs-Branches und Pull Requests.
- Testumgebung mit GitHub Actions und GitHub-hosted Runnern.
- Hosting für Entwicklungs- und Testversionen über GitHub Pages.
- Ablage für Quellcode, Dokumentation, Testberichte und Build-Artefakte.

Das fertige Produkt soll unabhängig von GitHub als statische Webanwendung ausführbar und weitergebbar sein.

## 2. Zielplattformen und Ausgabeformate

### Browser
- Direkt über eine URL aufrufbar.
- Unterstützung für aktuelle Desktop-Browser.
- Unterstützung für Smartphones und Touch-Eingabe.
- Bedienung am PC mit Maus und Tastatur.

### Lokale Ausführung
- Bereitstellung eines vollständigen ZIP-Pakets.
- `index.html` liegt im Paket auf oberster Ebene.
- Ressourcen werden mit relativen Pfaden eingebunden.
- Keine zwingende Verbindung zu einem eigenen Backend.
- Lokale Ausführung durch Öffnen der HTML-Datei wird angestrebt.
- Browser-Sicherheitsbeschränkungen für lokale Dateien beachten. Falls nötig, zusätzlich einen einfachen lokalen HTTP-Startweg dokumentieren.

### itch.io
- Export als HTML5-Browserprojekt.
- ZIP enthält alle benötigten Laufzeitdateien und Ressourcen.
- Einstiegspunkt ist `index.html` im ZIP-Hauptverzeichnis.
- Das itch.io-Paket wird aus demselben geprüften Build erzeugt wie die GitHub-Pages-Version.

## 3. Geplante technische Architektur

Die konkrete 3D-Engine und die Build-Werkzeuge werden vor der Implementierung anhand eines kleinen technischen Vergleichs ausgewählt. Es wird keine Engine oder zusätzliche Abhängigkeit ohne Prüfung festgelegt.

Geplante Bereiche:
- Kartenansicht und Kamera-Steuerung.
- 3D-Rendering und Szenenverwaltung.
- Gelände, Gebäude und weitere Kartenelemente als getrennte Module.
- Datenimport und Geodaten-Verarbeitung.
- Texturen und Materialien.
- Desktop- und Touch-Steuerung.
- Performance-Management mit LOD und bedarfsgerechtem Laden.
- Fehlerbehandlung und Diagnose.
- Build- und Exportprozess.

Die Anwendung soll modular aufgebaut sein. Darstellung, Datenverarbeitung, Steuerung und Diagnose werden möglichst klar voneinander getrennt.

## 4. GitHub- und Deployment-Konzept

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
- Diese Workflow-Token-Berechtigungen sind von den Berechtigungen der ChatGPT-GitHub-Verbindung zu unterscheiden.
- Deployment wird erst aktiviert, wenn Build und Prüfungen erfolgreich sind.

### GitHub Actions
- Ausschließlich GitHub-hosted Runner.
- Keine Self-hosted Runner.
- Keine Tokens, Passwörter oder privaten Schlüssel im Quellcode.
- Keine unnötigen Workflow-Berechtigungen.
- CI und Deployment bleiben getrennte Aufgaben.
- Pull-Request-Workflows erhalten keine unnötigen Veröffentlichungsrechte.

## 5. Teststrategie

Geplante Prüfungen:
- Syntax- und Build-Prüfungen.
- Automatisierte Funktionstests.
- Prüfung der erzeugten Verzeichnis- und ZIP-Struktur.
- Sicherstellen, dass `index.html` im ZIP-Hauptverzeichnis liegt.
- Prüfung auf fehlende oder falsch referenzierte Ressourcen.
- Browser-Tests mit Chromium, Firefox und WebKit.
- Desktop- und mobile Darstellung.
- Ladezeit, Speicherverbrauch und Rendering-Performance.
- Prüfung des lokalen Startverhaltens und Dokumentation eventueller Browser-Einschränkungen.

Ein Test gilt nur dann als bestanden, wenn er tatsächlich ausgeführt und sein Ergebnis ausgewertet wurde.

## 6. Geplanter Entwicklungsablauf

| Phase | Inhalt | Status |
|---|---|---|
| 1 | Projektziele und Anforderungen dokumentieren | Geplant |
| 2 | 3D-Engine und Build-Werkzeuge vergleichen | Offen |
| 3 | Architektur und Verzeichnisstruktur festlegen | Offen |
| 4 | Minimale 3D-Szene und Kamera implementieren | Offen |
| 5 | Karten-/Geodaten-Grundlage integrieren | Offen |
| 6 | Desktop- und Touch-Steuerung umsetzen | Offen |
| 7 | CI-, Browser- und Performance-Tests erweitern | Offen |
| 8 | GitHub-Pages-Testdeployment einrichten | Offen |
| 9 | Eigenständigen HTML5-/ZIP-Export erstellen | Offen |
| 10 | itch.io-Paket prüfen und Veröffentlichung vorbereiten | Offen |

## 7. Qualitäts- und Sicherheitsregeln

- Vor jeder Änderung Repository, Branches, Dateien und relevante Logs prüfen.
- Bestehende Funktionen erhalten, sobald eine Grundlage vorhanden ist.
- Keine kosmetischen Versionssprünge oder unbegründeten Umbauten.
- Geänderte Dateien vollständig und nachvollziehbar dokumentieren.
- Fehlerursachen nicht vermuten oder als bestätigt darstellen, solange Nachweise fehlen.
- Keine Änderungen an `main`, keine Merges und keine Veröffentlichungen ohne ausdrückliche Freigabe.
- Rücksetzpunkte über Commit-SHAs dokumentieren.
- Keine unnötigen Abhängigkeiten einführen.
- Projektstatus klar unterscheiden: geplant, implementiert, statisch geprüft, automatisch getestet, browser-getestet, GitHub-getestet und veröffentlicht.

## 8. Abnahmekriterien für die erste lauffähige Version

Die erste lauffähige Version ist erst erreicht, wenn:
- eine eigenständige 3D-Szene im Browser startet;
- die Kamera am PC bedienbar ist;
- eine grundlegende Touch-Steuerung funktioniert;
- der Build reproduzierbar erstellt werden kann;
- GitHub Actions die festgelegten Prüfungen erfolgreich ausführt;
- GitHub Pages die geprüfte Version bereitstellt;
- ein vollständiges HTML5-ZIP mit `index.html` im Hauptverzeichnis erzeugt wird;
- die ZIP-Struktur und die Ressourcenpfade geprüft wurden.

Die itch.io-Veröffentlichung bleibt ein separater, zustimmungspflichtiger Schritt.

## 9. Offene Entscheidungen

Vor dem eigentlichen Aufbau müssen folgende Punkte untersucht und dokumentiert werden:
- geeignete 3D-Engine für eine performante, browserbasierte Karte;
- geeignete Geodatenquelle und Datenlizenz;
- Build-System und minimale Abhängigkeiten;
- gewünschte erste Kartenregion und erster Funktionsumfang;
- Umgang mit grossen Datenmengen und Offline-Ressourcen.

## 10. Änderungs- und Testprotokoll

Jeder Umsetzungsschritt erhält einen eigenen Eintrag mit:
- Datum und Aufgaben-ID;
- Branch und Ausgangs-Commit;
- betroffenen Dateien;
- konkreter Änderung;
- ausgeführten Tests und deren Ergebnissen;
- GitHub-Run-/Job-IDs, falls vorhanden;
- offenen Punkten und Rücksetzpunkt.

---

**Verbindlichkeit:** Dieser Plan beschreibt das Ziel und den vorgesehenen Ablauf. Er dokumentiert keine bereits implementierten oder getesteten Funktionen. Vor der Implementierung werden Engine, Datenquellen und Architektur anhand konkreter Kriterien geprüft.
