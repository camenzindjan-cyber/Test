# Pirate Bay – Mobile Web Arbeitsbericht

**Repository:** `camenzindjan-cyber/Test`  
**Arbeitsbranch:** `fix/pirate-bay-mobile-ocean`  
**Basisbranch:** `project/pirate-bay-phase1`  
**Ausgangscommit:** `4ded2ce41a6e561d92e2194e34039fd17e480d5a`

## Diagnose
- Die bisherige GitHub-Datei `Pirate Bay/index.html` war eine ältere Szene mit zehn Inseln und nicht die lokal erstellte Ocean-Base-V3.
- Das iOS-Dateivorschaufenster ist keine zuverlässige Laufzeitumgebung für ES-Module/WebGL. Der Browser-Link muss über HTTPS ausgeliefert werden.
- Ein früherer GitHub-Pages-Workflow-Run (`49720906651`) endete mit `failure`. Die zugehörige Job-Metadaten zeigen `runner_id: 0`, leeren Runner-Namen und keine Steps. Der Fehler trat somit vor einer dokumentierten Step-Ausführung auf; die konkrete Ursache ist nicht bestätigt.
- `main` wurde nicht verändert.

## Umsetzungsplan
1. Mobile-Ocean-HTML als vollständige `Pirate Bay/index.html` im isolierten Branch führen.
2. Viewport-Anpassung für `100dvh`, `visualViewport`, Resize und Geräteorientierung.
3. Mobile DPR auf maximal 1.5 begrenzen; Desktop maximal 2.
4. WebGL-Kontextverlust sichtbar melden.
5. Separaten GitHub-hosted-Runner-Workflow für statische Validierung verwenden.
6. Pages-Deployment erst nach erfolgreicher Validierung und Klärung der vorherigen Pages-Blockade.

## Änderungen
- Mobile-Ocean-Basis anstelle der alten Insel-Szene.
- Kein Merge nach `main`, keine Änderung an geschützten Daten.
- Neue statische Validierung mit minimaler Berechtigung `contents: read`.

## Status
- Implementiert: ja
- Lokal statisch geprüft: JavaScript-Syntax OK
- GitHub-getestet: Workflow-Ausführung ausstehend
- Browser-getestet: nein
- iPhone-getestet: nein
- Veröffentlicht: nein

## Rücksetzpunkt
Ausgangscommit: `4ded2ce41a6e561d92e2194e34039fd17e480d5a`.

## Offene Punkte
- GitHub-Pages-Fehlerursache klären und Pages-Konfiguration prüfen.
- Nach erfolgreichem HTTPS-Deployment Safari/iPhone und Android-Browser tatsächlich testen.
