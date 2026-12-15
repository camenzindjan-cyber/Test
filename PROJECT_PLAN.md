# Miami 3D – Projektplan

**Status:** Grundlagen dokumentiert; Engine-Prototyp als Nächstes  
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
- CI und Deployment trennen. Pages-Workflow typischerweise mit contents: read, pages: write und id-token: write.
- Datenquellen, Attribution, Lizenz, Caching und Offline-Rechte vor Verwendung prüfen.
- Vor Änderungen Branch, Dateien, Workflows und Logs untersuchen.
- Vollständige Änderungen und tatsächliche Testergebnisse dokumentieren.

## Phasen
1. Anforderungen und Projektbasis – dokumentiert.
2. Engine-Auswahl durch Machbarkeitstest – offen.
3. Verzeichnisstruktur und Architektur – offen.
4. Minimaler Miami-Kartenprototyp mit freier Kamera – offen.
5. Gebäude-/Gelände-/Wasserdaten integrieren – offen.
6. Verkehr, Passanten und Animationen – offen.
7. Mobile und Performance-Optimierung – offen.
8. CI, Browser-Tests und GitHub-Pages-Deployment – offen.
9. HTML5-/ZIP-Export und itch.io-Prüfung – offen.

## Abnahmekriterien für den ersten Prototyp
- Miami-Ansicht startet im Browser.
- Kamera lässt sich frei bewegen.
- Ein selbst erzeugtes 3D-Testgebäude wird sichtbar.
- Fehler und WebGL-Kontextverlust werden nachvollziehbar behandelt.
- Build läuft reproduzierbar.
- Desktop- und Smartphone-Verhalten wird tatsächlich geprüft.

## Statusregeln
Implementiert, statisch geprüft, automatisch getestet, browser-getestet, GitHub-getestet und veröffentlicht werden getrennt ausgewiesen. Keine Prüfung gilt als bestanden, wenn sie nicht ausgeführt und ausgewertet wurde.
