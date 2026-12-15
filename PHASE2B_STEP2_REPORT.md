# Phase 2B – Schritt 2: Fassaden, Fenster und Eingangstür

**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `learning/independent-3d-foundation`  
**Ausgangsbasis:** Schritt 1 – geprüfter Referenzgebäudekörper

## Umsetzung
- Fassadenfenster werden nun auf Front, Rückseite, linker und rechter Seite erzeugt.
- Fensterpositionen werden relativ zur jeweiligen Fassadenbreite und Gebäudehöhe berechnet.
- Die Fenstergeometrie richtet ihre lange Achse an der jeweiligen Fassadenseite aus.
- Eine Eingangstür wird an der Vorderseite mittig ergänzt.
- Fenster in der Türzone werden ausgelassen, damit sich Fenster und Tür nicht überlagern.
- Fenster und Tür erhalten Fassaden- und Rollenmetadaten.
- Der Geometriebericht zählt Fenster pro Fassadenseite und prüft, ob alle vier Seiten Fenster besitzen und genau eine Tür vorhanden ist.

## Technische Abgrenzung
Fenster und Tür sind derzeit aufgesetzte Fassadenelemente. Die Wand wird noch nicht durch echte Öffnungen ausgeschnitten. Es handelt sich daher noch nicht um konstruktiv durchbrochene Wandgeometrie oder echte Fensterrahmen. Diese Ausarbeitung bleibt ein eigener Qualitätsausbau und wird nicht fälschlich als erledigt bezeichnet.

## Regressionstests
- Fensterverteilung auf allen vier Fassadenseiten.
- Eine Tür an der Vorderseite.
- Freihaltung des Türbereichs von unteren Frontfenstern.
- Verhalten bei deaktivierten Fenstern.
- Bestehende Grundkörper-, Topologie-, UI- und Build-Tests bleiben enthalten.

## Prüfung
Ergebnisse des aktuellen GitHub-Actions-Laufs werden nach Abschluss ergänzt. Die visuelle Prüfung im Browser und auf dem iPhone bleibt separat offen.

## Sicherheit
- Änderungen ausschließlich im Branch `learning/independent-3d-foundation`.
- `main` bleibt unverändert.
- Keine Übernahme von Code oder Assets aus anderen Projekten.
