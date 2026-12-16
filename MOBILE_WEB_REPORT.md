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

## Pages-Deployment
Der bisherige Pages-Run `49720906651` ist fehlgeschlagen, bevor ein Runner zugewiesen wurde. Es liegen keine Step-Logs vor; Ursache unbestätigt. Deshalb wurde kein weiterer Deployment-Versuch blind gestartet. Für einen funktionierenden öffentlichen HTTPS-Link muss diese Pages-Blockade zuerst geklärt werden.

## Rücksetzpunkt
Ausgangscommit: `4ded2ce41a6e561d92e2194e34039fd17e480d5a`.

## Offene Punkte
- GitHub-Pages-Konfiguration bzw. Grund des Runner-losen Fehlschlags untersuchen.
- Danach HTTPS-Bereitstellung durchführen.
- Anschliessend Safari/iPhone und Android-Browser tatsächlich testen.
