# Unabhängiges 3D-Lernprojekt – verbindlicher Startplan

**Repository:** `camenzindjan-cyber/Test`  
**Arbeitsbranch:** `learning/independent-3d-foundation`  
**Status:** Phase 1–3 als Grundlage implementiert und über GitHub Pages veröffentlicht; Phase 3: 13 automatische Tests, Produktionsbuild und Deployment erfolgreich. Die mobile Bedienung wurde vom Nutzer visuell auf dem iPhone bestätigt; Touch-Details und Vollbild bleiben separat praktisch zu prüfen. Vor weiteren Funktionsausbauten hat die Perfektionierung der 3D-Objekte und Gebäude Vorrang.

## 1. Zweck

Dieses Repository dient dazu, eine saubere und nachvollziehbare Entwicklungsweise für ein neues 3D-Kartenprojekt zu erlernen. Wir beginnen bewusst mit einer kleinen, neutralen 3D-Testwelt. Es wird zunächst keine reale Stadt und kein bestehendes Kartenprojekt nachgebildet.

Das Ziel ist, Technik, Architektur, Tests, GitHub-Abläufe und Fehlerdiagnose Schritt für Schritt zu verstehen, bevor Umfang und geografisches Ziel festgelegt werden.

## 2. Strikte Projektisolation – verbindliche Regel

Dieses Projekt ist vollständig eigenständig.

- Andere Projekte dürfen dieses Projekt weder technisch noch organisatorisch beeinflussen.
- Es werden keine Quellcodedateien, Module, Daten, Geometrien, Texturen, Assets, Workflows, Konfigurationen, Abhängigkeiten oder Architekturentscheidungen aus anderen Projekten übernommen.
- Auch vermeintlich funktionierende Lösungen aus anderen Projekten werden nicht ungeprüft kopiert.
- Namen, Versionsstände, Fehlerzustände und unfertige Strukturen anderer Projekte werden nicht als Grundlage verwendet.
- Es gibt keine gemeinsamen Dateien, Branches, Builds, Deployments oder Datenbestände.
- Änderungen in anderen Projekten dürfen hier keine automatischen Änderungen auslösen.
- Vor jeder Erweiterung wird ausschließlich der Zustand dieses Repositories und dieses Projekts geprüft.

**Richtung der Wissenstransfers:** Dieses Projekt darf später helfen, Fehler und Stagnation in anderen Projekten zu vermeiden. Dafür werden hier allgemeine, nachweislich hilfreiche Entwicklungsregeln, Testmethoden und Diagnoseverfahren dokumentiert. Übertragen werden nur abstrakte Erkenntnisse und Checklisten – niemals ungeprüft Projektcode, Projektdateien oder projektspezifische Lösungen. Jede spätere Anwendung in einem anderen Projekt muss dort separat geprüft und freigegeben werden.

Diese Isolation hat Vorrang vor Bequemlichkeit, Wiederverwendung und vermeintlicher Zeitersparnis.

## 3. Lern- und Entwicklungsplan

### Phase 1 – Kleine 3D-Testwelt

- Eine einfache Szene mit Boden, Beleuchtung und Kamera erstellen.
- Einige geometrische Testobjekte und einfache Gebäude ergänzen.
- Kamera drehen, zoomen und verschieben können.
- Die Szene im Browser starten.
- Noch keine realen Geodaten, keine Stadt und kein externes Kartenmaterial verwenden.

**Lernziel:** Verstehen, wie eine 3D-Szene aufgebaut, gerendert und gesteuert wird.

### Phase 2 – Gebäude und Geometrie

- Gebäude prozedural aus einfachen Grundformen erzeugen.
- Gebäudehöhen und Grundflächen verändern.
- Dächer und Fassaden ergänzen.
- Geometriefehler sichtbar machen und einfache Prüfungen einführen.

**Lernziel:** Verstehen, wie 3D-Objekte aufgebaut und überprüft werden.

### Phase 2B – Qualitätsausbau der 3D-Objekte und Gebäude (nächste Priorität)

Diese Qualitätsphase hat Vorrang vor weiteren Funktions- oder Szenenerweiterungen. Die bisherige Testwelt enthält einfache prozedurale Gebäude als Ausgangsbasis. Bevor weitere Gebäudevarianten oder umfangreiche Szenenfunktionen ergänzt werden, wird ein einzelnes Referenzgebäude vollständig ausgearbeitet und geprüft.

**Verbindliche Reihenfolge:**

1. **Gebäudekörper und Grundgeometrie**
   - Saubere, nachvollziehbare Grundrisse und Gebäudehöhen.
   - Geschlossene Wandflächen und korrekte Gebäudeecken.
   - Konsistente Massangaben und stabile Geometrieerzeugung.
2. **Fassaden**
   - Fenster und Türen auf allen vorgesehenen Gebäudeseiten.
   - Korrekte Positionierung, Abstände und Proportionen.
   - Saubere Anschlüsse ohne sichtbare Durchdringungen oder offene Wandflächen.
3. **Dachsystem**
   - Flach-, Sattel- und danach weitere Dachformen.
   - Dachüberstände, Traufen, Ortgänge und Firste.
   - Saubere Dach-Wand-Anschlüsse und passende Dachflächen.
4. **Bauteile und Details**
   - Erst nach stabiler Grundgeometrie: Schornsteine, Balkone, Fensterrahmen, Türdetails und weitere Bauteile.
5. **Weitere Szenenobjekte**
   - Strasse, Strassenränder, Bordsteine, Gehwege und weitere Objekte erst nach Freigabe des Referenzgebäudes verbessern.
6. **Technische Qualitätsprüfung**
   - Vertex- und Index-Gültigkeit, Dreiecksflächen und Normalen prüfen.
   - Offene und nicht-manifold Kanten, doppelte Flächen und degenerierte Dreiecke erkennen.
   - Selbstüberschneidungen, Dach-Wand-Verbindungen und sichtbare Lücken untersuchen.
   - Visuelle Prüfung aus mehreren Blickwinkeln und auf mobilen Geräten.

**Referenzgebäude als Qualitätsgate:**
- Zuerst genau ein Referenzgebäude fertigstellen.
- Geometrie- und Sichtprüfungen für dieses Gebäude ausführen und dokumentieren.
- Erkannte Fehlerursachen beheben und Regressionstests ergänzen.
- Erst wenn das Referenzgebäude die vereinbarten Prüfungen besteht und visuell bestätigt wurde, den Generator auf weitere Gebäudevarianten ausweiten.

**Wichtige Abgrenzung:** Die derzeitige Funktion `inspectBuildingGeometry` prüft nur grundlegende Strukturbedingungen und endliche Vertex-Koordinaten. Sie ist keine vollständige Mesh-, Topologie-, Volumen- oder Sichtprüfung. Diese Grenzen dürfen nicht als bereits gelöste Qualitätsmerkmale dargestellt werden.

**Lernziel:** Ein belastbares Verfahren für hochwertige, überprüfbare 3D-Objekte entwickeln, bevor die Szene vergrössert oder weitere Funktionen ergänzt werden.

**Status:** Schritt 1 – Gebäudekörper/Grundgeometrie implementiert und geprüft (15/15 Tests). Schritt 2 – Fenster und Tür auf allen vier Fassadenseitenpositionen implementiert; Schritt 3 ersetzt die durchgehende Wand durch extrudierte Fassaden mit echten ausgesparten Fenster- und Türöffnungen. Automatische Prüfung und visuelle Kontrolle laufen/bleiben separat offen.

**Phase-2B-Prüffortschritt (16.12.2026):** Die Dach-Wand-Prüfung kontrolliert jetzt die Wandoberkante, die Dachunterkante und die vollständige Überdeckung des Gebäudegrundrisses. Die Dachüberstände werden je Seite ausgegeben. Es handelt sich um eine Bounding-Box-/Höhenprüfung; sie ersetzt noch keine flächenbasierte Schnitt-, Volumen- oder Sichtprüfung.

### Phase 3 – Steuerung und Benutzeroberfläche

- Maus- und Tastatursteuerung.
- Touch-Steuerung für mobile Geräte.
- Zoom, Rotation und Verschiebung.
- Vollbildmodus und einfache Bedienelemente.

**Lernziel:** Eine verständliche und zuverlässige Bedienung schaffen.

**Status:** Grundfunktionen implementiert und über GitHub Actions getestet (13/13 Tests, Build und Pages-Deployment erfolgreich). Praktische Touch- und Vollbildprüfung auf iOS bleibt teilweise offen. Weitere UI-Ausbauschritte haben bis zum Abschluss der Qualitätsphase 2B keine Priorität.

### Phase 4 – Materialien und Beleuchtung

- Eigene Materialien für Boden, Gebäude, Dächer und Strassen.
- Lichtquellen und Schatten.
- Einfache Texturen.
- Prüfung auf Darstellungsfehler und unnötige Renderlast.

**Lernziel:** 3D-Objekte klar und konsistent darstellen.

### Phase 5 – GitHub, Tests und reproduzierbare Builds

- Entwicklung ausschließlich in eigenen Arbeitsbranches.
- Automatische Syntax-, Struktur- und Funktionstests.
- GitHub-hosted Runner; keine Self-hosted Runner.
- Minimale Workflow-Berechtigungen.
- Pull Requests zur Prüfung.
- Reproduzierbarer Build und später ein ZIP-Testpaket.
- Hosting und Veröffentlichung erst nach separater Freigabe.

**Lernziel:** Änderungen sicher, überprüfbar und rücksetzbar durchführen.

## 4. Technische Ausgangsempfehlung

Für die erste kleine Testwelt ist Three.js eine geeignete Option. Vite kann als schlankes Entwicklungs- und Build-Werkzeug geprüft werden. Die endgültige Auswahl erfolgt nach einem kleinen Machbarkeitstest.

Es werden keine unnötigen Abhängigkeiten hinzugefügt. Vor jeder Installation werden Zweck, Wartungszustand und Notwendigkeit geprüft.

## 5. Verbindlicher Arbeitsablauf

Vor jeder Änderung:

1. Repository, aktuellen Branch und Commit prüfen.
2. Betroffene Dateien und vorhandene Tests lesen.
3. Fehler und Logs untersuchen, falls ein Fehler vorliegt.
4. Ursache von Vermutung unterscheiden.
5. Änderung, erwartetes Ergebnis und Rücksetzpunkt dokumentieren.
6. Nur im freigegebenen Arbeitsbranch ändern.
7. Geänderte Dateien vollständig prüfen.
8. Passende Tests tatsächlich ausführen und Ergebnisse sichern.
9. Ergebnis und offene Punkte dokumentieren.

Fehlgeschlagene Tests werden zuerst analysiert. Ein unveränderter Fehler wird nicht blind erneut gestartet.

## 6. Schutz vor wiederkehrenden Fehlern und Stagnation

Das Lernprojekt soll bewusst eine nachvollziehbare Fehlerkultur entwickeln:

- Jede Fehlerursache wird mit konkreten Logs oder reproduzierbaren Tests belegt.
- Bereits erfolglose Lösungsversuche werden dokumentiert, damit sie nicht ständig wiederholt werden.
- Vor einer Änderung wird geprüft, ob sie das eigentliche Problem löst oder nur Symptome verdeckt.
- Änderungen bleiben klein und einzeln überprüfbar.
- Nach jeder Korrektur folgt ein passender Regressionstest.
- Bei wiederholtem Scheitern wird die Vorgehensweise überprüft, statt dieselbe Maßnahme erneut auszuführen.
- Architekturentscheidungen erhalten eine Begründung und können später anhand von Testergebnissen neu bewertet werden.
- Rücksetzpunkte werden über Commit-SHAs festgehalten.
- Ungeklärte Probleme bleiben sichtbar und werden nicht als gelöst bezeichnet.

## 7. Einheitliche Statusangaben

| Status | Bedeutung |
|---|---|
| Geplant | Noch nicht umgesetzt |
| Implementiert | Änderung wurde gespeichert |
| Statisch geprüft | Dateien und Struktur wurden geprüft |
| Automatisch getestet | Automatisierter Test wurde ausgeführt |
| Browser-getestet | Im genannten Browser tatsächlich geprüft |
| GitHub-getestet | GitHub-Actions-Lauf wurde ausgewertet |
| Veröffentlicht | Veröffentlichung wurde tatsächlich durchgeführt |
| Offen / fehlgeschlagen | Prüfung ausstehend oder nicht bestanden |

Ein grüner Workflow allein beweist nicht, dass die Anwendung vollständig funktioniert.

## 8. Dokumentation und Lerntransfer

Für jeden relevanten Arbeitsschritt werden festgehalten:

- Datum, Aufgabe und Ziel.
- Branch und Ausgangs-Commit.
- Geänderte Dateien.
- Tatsächlich vorgenommene Änderung.
- Ausgeführte Tests und deren Ergebnisse.
- Run- und Job-IDs, sofern vorhanden.
- Fehler, bestätigte Ursachen und erfolglose Versuche.
- Offene Punkte und Rücksetzpunkt.

Aus abgeschlossenen Arbeiten entsteht eine projektunabhängige Checkliste für gute Entwicklungsabläufe. Diese Checkliste kann später dazu dienen, in anderen Projekten typische Ursachen für Fehlerwiederholungen, unklare Zuständigkeiten, unnötige Umbauten und Entwicklungsstillstand früh zu erkennen. Eine Übernahme erfolgt nur als allgemeine Methode und nach Prüfung im jeweiligen Zielprojekt.

## 9. Sicherheits- und Freigaberegeln

- `main` bleibt unangetastet, solange keine ausdrückliche Freigabe vorliegt.
- Keine Merges, Releases oder Veröffentlichungen ohne Zustimmung.
- Keine Tokens, Passwörter oder privaten Schlüssel im Quellcode.
- Ausschließlich GitHub-hosted Runner.
- Minimale Workflow-Berechtigungen.
- Keine Änderungen an anderen Repositories im Rahmen dieses Lernprojekts.

## 10. Aktueller nächster Umsetzungsschritt

Die neutrale 3D-Testwelt, der prozedurale Gebäudegenerator und die grundlegende mobile Bedienung sind bereits vorhanden. Der nächste Auftrag ist deshalb nicht der erneute Aufbau der Testwelt, sondern Phase 2B: Qualitätsausbau eines einzelnen Referenzgebäudes.

Vor Beginn werden Repository, Branch, aktueller Commit, betroffene Dateien und vorhandene Tests erneut geprüft. Danach werden zuerst Grundkörper und Fassaden des Referenzgebäudes verbessert, anschliessend Dächer und Anschlüsse. Die automatische Qualitätsprüfung wird passend zu den tatsächlich implementierten Prüfungen erweitert. Weitere Gebäude und Szenenobjekte werden erst nach erfolgreicher Prüfung des Referenzgebäudes ausgebaut.

**Wichtig:** Der Plan legt die nächste Priorität fest. Er behauptet nicht, dass die geplanten Qualitätsverbesserungen bereits implementiert oder getestet wurden.
