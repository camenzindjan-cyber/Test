# Pirate Bay – Mobile Web Arbeitsbericht

**Repository:** `camenzindjan-cyber/Test`  
**Arbeitsbranch:** `fix/pirate-bay-mobile-ocean`  
**Basisbranch:** `project/pirate-bay-phase1`  
**Ausgangscommit:** `4ded2ce41a6e561d92e2194e34039fd17e480d5a`

## Diagnose
- Die bisherige GitHub-Datei `Pirate Bay/index.html` war eine ältere Szene mit zehn Inseln und nicht die lokal erstellte Ocean-Base-V3.
- Das iOS-Dateivorschaufenster ist keine zuverlässige Laufzeitumgebung für ES-Module/WebGL. Der Browser-Link muss über HTTPS ausgeliefert werden.
- Ein früherer GitHub-Pages-Workflow-Run (`49720906651`) endete mit `failure`. Die Job-Metadaten zeigen `runner_id: 0`, leeren Runner-Namen und keine Steps. Der Fehler trat vor einer dokumentierten Step-Ausführung auf; die konkrete Ursache ist nicht bestätigt.
- `main` wurde nicht verändert.

## Umgesetzte Änderungen
- Mobile-Ocean-Basis anstelle der alten Insel-Szene.
- Viewport-Anpassung mit `100dvh`, `visualViewport`, Resize und Geräteorientierung.
- Mobile Pixel-Ratio maximal 1.5; Desktop maximal 2.
- WebGL-Kontextverlust wird sichtbar gemeldet.
- Touch-/Maussteuerung über OrbitControls, Zoomdistanz bis 520.
- Separate GitHub-hosted-Runner-Validierung mit `contents: read`.
- README und dieser Bericht aktualisiert.
- Kein Merge nach `main`, keine Änderung an geschützten Daten.

## Prüfstatus
- Implementiert: ja
- Lokal statisch geprüft: JavaScript-Syntax OK
- GitHub-getestet: **bestanden**
- Workflow: `Pirate Bay – Mobile Web Validation`
- Run-ID: `49909605752`
- Job-ID: `153818906661`
- Runner: GitHub-hosted `ubuntu-latest`
- Schritte: Checkout, Node.js 22, Importmap-/Mobile-Schutz-Prüfung und JavaScript-Syntaxprüfung erfolgreich
- Browser-getestet: nein
- iPhone-/Android-getestet: nein
- Veröffentlicht: nein

## Pages-Deployment – Workflow-Korrektur
- Fehlerlauf `49720906651`: Job `153163957948` endete mit `failure`; `runner_id: 0`, leerer Runner-Name und keine Steps. Damit ist belegt, dass der Job vor einer Runner-Zuweisung abbrach. Die konkrete Plattformursache ist aus den verfügbaren Metadaten nicht bestimmbar.
- Die mobile Validierung auf `ubuntu-latest` war separat erfolgreich (Run `49909605752`, Job `153818906661`).
- Der Pages-Workflow war nur an `project/pirate-bay-phase1` gebunden und checkte dort die alte HTML-Datei aus. Das war ein zusätzlicher, bestätigter Konfigurationsfehler für den neuen mobilen Stand.
- Korrigiert auf Branch `fix/pirate-bay-mobile-ocean`: Workflow-Dispatch statt automatischer Veröffentlichung bei jedem Push; Checkout der bestehenden Website aus `main`; Checkout der aktuellen Pirate-Bay-Datei aus `fix/pirate-bay-mobile-ocean`; Einfügen unter `public/pirate-bay/index.html`; minimale erforderliche Pages-Berechtigungen.
- Workflow-Änderungscommit: `5fdd3a2cbe8658786e251f961c3d59d9bd53d9e0`.
- Deployment wurde absichtlich noch nicht gestartet, damit ohne separate Freigabe keine Veröffentlichung erfolgt.

## Rücksetzpunkt
Ausgangscommit: `4ded2ce41a6e561d92e2194e34039fd17e480d5a`.

## Offene Punkte
- GitHub-Pages-Einstellungen/Environment-Berechtigung bleiben zu verifizieren; der alte Runner-lose Fehlschlag hat keine eindeutige Ursache.
- Workflow manuell starten, sobald die Veröffentlichung ausdrücklich freigegeben ist.
- Danach HTTPS-Bereitstellung prüfen.
- Anschliessend Safari/iPhone und Android-Browser tatsächlich testen.
