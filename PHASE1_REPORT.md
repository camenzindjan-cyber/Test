# Phase-1-Arbeitsbericht – neutrale 3D-Testwelt

**Repository:** `camenzindjan-cyber/Test`  
**Branch:** `learning/independent-3d-foundation`  
**Aktueller Implementierungs-/Deploy-Commit:** `6a65f5bc1426c0c25010104018c5e2232fda6ade`

## 1. Ziel

Eine neutrale, unabhängige 3D-Testwelt als erste Lernstufe bereitstellen. Keine reale Stadt, keine externen Geodaten und keine Übernahme aus anderen Projekten.

## 2. Implementierte Dateien

- `package.json` – Vite-/Three.js-Projekt und Skripte.
- `vite.config.js` – korrekter Basis-Pfad für GitHub Pages unter `/Test/`.
- `index.html` – Einstiegspunkt und Informationsoberfläche.
- `src/main.js` – Three.js-Szene, Kamera, Licht, Boden, Teststrasse, fünf Gebäude und ein geometrisches Testobjekt.
- `src/style.css` – responsive Oberfläche.
- `tests/phase1.test.js` – fünf Struktur- und Konfigurationsprüfungen.
- `.github/workflows/phase1-ci.yml` – GitHub Actions für Installation, Tests, Build und branchgebundene Pages-Veröffentlichung.
- `README.md` – lokale Start- und Live-Testanleitung.

## 3. Fehlerprotokoll

### E-P1-001 – Fehlende npm-Lockdatei beim Setup

- Erster Run: `49671320843`; Job: `152995917275`.
- Ergebnis: fehlgeschlagen.
- Bestätigte Ursache: `actions/setup-node` war mit `cache: npm` konfiguriert, aber es existierte keine unterstützte Lockdatei.
- Korrektur: npm-Cache-Konfiguration aus dem Workflow entfernt.
- Korrigierter Run: `49671349170`; Job: `152996016136`; Ergebnis: erfolgreich.

### E-P1-002 – Erster Pages-Deploy-Job startete nicht

- Run: `49672380607`; Deploy-Job: `152999824289`.
- Build und Artefakt-Upload waren erfolgreich; der Deploy-Job schlug vor der Runner-Zuweisung fehl und enthielt keine ausführbaren Schritte.
- Eine genaue Fehlermeldung aus dem Job-Log war über die verfügbare Schnittstelle nicht abrufbar. Die Ursache wird deshalb nicht als abschließend bewiesen dargestellt.
- Maßnahme: separates Preview-Environment `independent-3d-preview` für den isolierten Entwicklungsbranch verwendet.

## 4. Erfolgreicher Build und Deployment-Nachweis

### GitHub Actions – Run 4

- Run-ID: `49672535808`
- Build-Job-ID: `153000246512`
- Deploy-Job-ID: `153000385696`
- Commit: `6a65f5bc1426c0c25010104018c5e2232fda6ade`
- Runner: GitHub-hosted `ubuntu-latest`
- Node.js: 22
- Build-Job: erfolgreich.
- Automatische Tests: 5 bestanden, 0 fehlgeschlagen.
- Vite-Produktionsbuild: erfolgreich.
- GitHub-Pages-Artefakt: erfolgreich erstellt.
- Deploy-Job: erfolgreich.
- Workflow-Endstatus: erfolgreich.

### Live-Adresse

https://camenzindjan-cyber.github.io/Test/

Die Pages-Veröffentlichung wurde durch den erfolgreichen Deploy-Job bestätigt. Eine manuelle visuelle Browserprüfung der 3D-Darstellung auf Desktop und Smartphone ist weiterhin offen.

## 5. Build-Hinweis

Der Vite-Build meldet weiterhin einen JavaScript-Chunk von ungefähr 501 kB und überschreitet damit die standardmässige Warnschwelle. Der Build ist erfolgreich; eine Optimierung ist noch nicht erfolgt.

## 6. Status

| Prüfung | Status |
|---|---|
| Implementierung im Branch gespeichert | Ja |
| Struktur-/Konfigurationstests | 5/5 erfolgreich |
| GitHub Actions Build | Erfolgreich |
| Produktionsbuild | Erfolgreich |
| Pages-Artefakt | Erfolgreich |
| GitHub Pages Deployment | Erfolgreich |
| Live-Adresse | Veröffentlicht |
| Manuelle Browserprüfung | Offen |
| Mobile Touch-Prüfung auf echtem Gerät | Offen |
| Merge nach main | Nein |
| main verändert | Nein |

## 7. Sicherheit und Isolation

- Änderungen ausschließlich in `learning/independent-3d-foundation`.
- `main` blieb unverändert.
- Keine anderen Repositories wurden geändert.
- Keine Dateien, Assets, Daten oder Workflows aus anderen Projekten übernommen.
- Ausschließlich GitHub-hosted Runner.
- Keine Secrets verwendet.
- Veröffentlichungsworkflow hat nur die notwendigen `pages: write`- und `id-token: write`-Rechte im Deploy-Job; Build-Job bleibt bei `contents: read`.

## 8. Rücksetzpunkt

Implementierungs- und Deployment-Stand: `6a65f5bc1426c0c25010104018c5e2232fda6ade`.

## 9. Nächster Schritt

Die Live-Szene manuell auf Desktop und Smartphone prüfen. Erst danach Phase 1 visuell als browsergetestet einstufen.

## 10. UI- und Kamera-Anpassung

**Änderungscommit:** `b5cdf4ae35d97b520be2188d98501a43fa17bc30`

- Das Informationsmenü lässt sich jetzt über einen transparenten Hamburger-Button ein- und ausblenden.
- Der Button sitzt links oben und berücksichtigt die Safe-Area-Abstände mobiler Geräte.
- Der Menüstatus wird über `aria-expanded` und `aria-label` zugänglich bekanntgegeben.
- Das Menü liegt unterhalb des Buttons und verschwindet vollständig, wenn es geschlossen wird.
- Die maximale OrbitControls-Zoomdistanz wurde von 55 auf 150 erhöht.
- Kamera-Far-Plane wurde auf 500 und die Nebelreichweite auf 100–350 angepasst, damit die Szene beim weiteren Herauszoomen nicht früh ausgeblendet wird.

### Testdiagnose und Korrektur

- Run `49673422050`: 6 Tests bestanden, 1 Test fehlgeschlagen.
- Ursache: Die neue CSS-Prüfung erwartete `top` und `left` ohne Semikolon dazwischen, obwohl beide gültigen CSS-Deklarationen auf derselben Zeile standen. Die Anwendung selbst war davon nicht betroffen.
- Test korrigiert: Positionierung wird nun über die beiden tatsächlichen CSS-Werte separat geprüft.
- Korrigierter Run `49673515436`: 7 Tests erfolgreich, Produktionsbuild erfolgreich, Pages-Artefakt erfolgreich.
- Deployment dieses korrigierten Builds: siehe Workflow-Status von Run `49673515436`.

