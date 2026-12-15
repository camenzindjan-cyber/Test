# Phase 2B – Schritt 1: Gebäudekörper und Grundgeometrie

**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `learning/independent-3d-foundation`  
**Ausgangs-Commit:** `38b4dba1baf9a46cd82b23a607c4f52c331b4aab`

## Ziel
Das erste Qualitätsgate ist der Gebäudekörper. Fassaden, Fenster, Türen und Dächer werden in diesem Schritt nicht weiterentwickelt, damit die Grundgeometrie unabhängig geprüft werden kann.

## Umsetzung
- Rechteckiger Gebäudegrundriss und Höhenbezug werden explizit in `userData` dokumentiert.
- Ein Gebäude kann als Referenzgebäude gekennzeichnet werden.
- Neuer Mesh-Topologieprüfer: Positionsbasierte Zusammenführung von Render-Vertices und Prüfung der Dreieckskanten.
- Erkennung von offenen Kanten, nicht-manifold Kanten, degenerierten Dreiecken, doppelten Dreiecken und ungültigen Vertex-Koordinaten.
- Gebäudestatus ist nur gültig, wenn der Wandkörper die neue Topologieprüfung besteht.

## Grenzen
Die Prüfung validiert den Wandkörper auf Kanteninzidenz und Dreiecksgrundbedingungen. Sie beweist noch keine Selbstüberschneidungsfreiheit, korrekte semantische Gebäudeabmessungen, Fassadenöffnungen, Dachanschlüsse oder visuelle Qualität. Diese folgen in separaten Schritten.

## Tests
- Referenzgrundriss und Höhenbezug.
- Geschlossener Wandkörper ohne offene oder nicht-manifold Kanten.
- Fehler-Injektion durch Entfernen eines Dreiecks; offene Kanten müssen erkannt werden.
- Bestehende Generator- und Regressionstests bleiben enthalten.
- Ergebnisse werden nach dem GitHub-Actions-Lauf ergänzt.

## Sicherheit und Rücksetzung
- Nur Branch `learning/independent-3d-foundation`.
- Kein Merge und keine Änderung an `main`.
- Keine Übernahme von Code oder Assets aus anderen Projekten.
- Rücksetzpunkt: `38b4dba1baf9a46cd82b23a607c4f52c331b4aab`.
