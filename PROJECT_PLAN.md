# Miami 3D – Projektplan

**Status:** Prototyp implementiert; Browserprüfung und Pages-Aktivierung offen  
**Repository:** camenzindjan-cyber/Test  
**Arbeitsbranch:** project/miami-3d-prototype  
**Ausgangscommit:** 1569aa72fa6f520558a328a32e7001f6b45f47ff

## Ziel
Eine eigenständige browserbasierte 3D-Karte von Miami von Grund auf entwickeln. Keine ungeprüfte Übernahme von Quellcode aus anderen Projekten.

GitHub ist Versionsverwaltung, CI-Testumgebung und Hosting für Testversionen. Das fertige Produkt soll als HTML5-/ZIP-Paket unabhängig von GitHub bereitgestellt werden können.

## Geografischer Umfang
- Downtown Miami, Brickell und Bayside
- Miami Beach, South Beach und Ocean Drive
- Wynwood und Little Havana
- Hafen, Küstenbereich und Biscayne Bay

Die genaue Abdeckung und Auflösung werden nach Verfügbarkeit und Lizenz der Geodaten festgelegt.

## Funktionsziele
- Detaillierte Gebäude mit eigenen Dach- und Fassadengeometrien und Materialien.
- Gelände, Strassen, Küste, Wasserflächen und Vegetation.
- Fahrende Fahrzeuge, Passanten und animierte Meereswellen.
- Freie 3D-Kamera und Tag-/Nachtbeleuchtung.
- LOD, Chunking, Streaming, Instancing und Caching.
- Desktop-Steuerung mit Maus/Tastatur sowie Touch-Steuerung.
- Mobile Qualitätsprofile und Messung von FPS, RAM und Ladezeiten.

## Ausgabe und Hosting
- GitHub Pages als Online-Test- und Hostingumgebung.
- Reproduzierbarer statischer Build.
- HTML5-ZIP für itch.io mit index.html im ZIP-Hauptverzeichnis.
- Ressourcen möglichst relativ und lokal gebündelt.
- file://-Start wird geprüft, aber nicht garantiert: Browser können lokale Module, Worker und Datenzugriffe blockieren. Ein einfacher lokaler HTTP-Startweg wird nötigenfalls mitgeliefert.
- Externe Datenquellen können eine Internetverbindung benötigen. Offline-Nutzung erfordert lokal mitgelieferte Daten und entsprechende Nutzungsrechte.

## Entwicklungs- und Sicherheitsregeln
- Nur im Repository Test und auf diesem Projektbranch entwickeln.
- main bleibt unverändert; keine Merges, Releases oder Veröffentlichungen ohne ausdrückliche Freigabe.
- Ausschliesslich GitHub-hosted Runner.
- Workflow-Berechtigungen minimal halten; keine Tokens oder Passwörter im Quellcode.
- CI und Deployment trennen. Pages-Workflow verwendet gezielte Berechtigungen für Pages und OIDC.
- Datenquellen, Attribution, Lizenz, Caching und Offline-Rechte vor Verwendung prüfen.
- Vor Änderungen Branch, Dateien, Workflows und Logs untersuchen.
- Vollständige Änderungen und tatsächliche Testergebnisse dokumentieren.

## Phasen
| Phase | Inhalt | Status |
|---|---|---|
| 1 | Anforderungen und Projektbasis | Dokumentiert |
| 2 | Engine-Auswahl durch Machbarkeitstest | CesiumJS-Prototyp erstellt; Browserprüfung offen |
| 3 | Verzeichnisstruktur und Architektur | Grundstruktur angelegt; endgültige Architektur offen |
| 4 | Minimale Miami-Kartenansicht und Kamera | Implementiert; Browserprüfung offen |
| 5 | Miami-Geodaten-Grundlage | Quellen identifiziert; konkrete Datensätze offen |
| 6 | Gebäude-/Gelände-/Wasserdaten integrieren | Offen |
| 7 | Verkehr, Passanten und Animationen | Offen |
| 8 | Mobile und Performance-Optimierung | Offen |
| 9 | CI und GitHub-Pages-Testdeployment | CI erfolgreich; Pages einmalig noch zu aktivieren |
| 10 | HTML5-/ZIP-Export und itch.io-Prüfung | Offen |

## Abnahmekriterien für den ersten Prototyp
- Miami-Ansicht startet im Browser.
- Kamera lässt sich frei bewegen.
- Ein selbst erzeugtes 3D-Testgebäude wird sichtbar.
- Fehler und WebGL-Kontextverlust werden nachvollziehbar behandelt.
- Build läuft reproduzierbar.
- Desktop- und Smartphone-Verhalten wird tatsächlich geprüft.

## Aktueller Nachweis
- Prototyp-Code und UI gespeichert.
- GitHub-CI Run 49664695030 erfolgreich: Syntaxprüfung und vier statische Smoke-Tests.
- GitHub-Pages Build-Job in Run 49664824556 erfolgreich; Artefakt hochgeladen.
- Pages-Deploy-Job fehlgeschlagen, da Pages im Repository noch nicht aktiviert war; keine Veröffentlichung erfolgt.
- Browser-Tests noch nicht durchgeführt.
- main blieb unverändert; kein Merge und keine itch.io-Veröffentlichung.

## Nächste Schritte
1. In Repository Settings → Pages die Source auf GitHub Actions setzen.
2. Pages-Workflow erneut ausführen und Deployment nachweisen.
3. Browser-Test in Chromium, Firefox und WebKit durchführen.
4. Danach echte Miami-Geodaten anhand DATA_SOURCES.md auswählen und lizenzrechtlich prüfen.
