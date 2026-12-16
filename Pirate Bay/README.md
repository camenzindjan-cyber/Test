# Pirate Bay – Mobile Ocean Base

Eigenständiger Three.js-Test im Repository `Test`. Dieser Branch dient dazu, die leere türkisblaue Meeresbasis auf mobilen Browsern vorzubereiten, bevor Inseln und Schiffe wieder ergänzt werden.

## Aktueller Umfang
- Leeres, animiertes türkises Low-Poly-Meer mit sichtbaren Wellen
- Three.js über Importmap und CDN; keine GLB-Dateien und keine API-Keys
- iPhone-/Android-Viewport-Unterstützung mit `100dvh` und `visualViewport`
- Touch-/Maussteuerung über OrbitControls, Zoomdistanz bis 520
- Mobile Pixel-Ratio-Begrenzung für geringere GPU-Last
- Statusanzeige und WebGL-Kontext-Fehlerbehandlung
- Vollbild-Schaltfläche mit Rückfallhinweis, wenn der Browser Fullscreen nicht unterstützt

## Start
Die Datei `index.html` muss über HTTPS oder einen lokalen statischen HTTP-Server aufgerufen werden. Das Öffnen über iOS-Dateivorschau/Quick Look ist kein gültiger Browser-Test: ES-Module und WebGL können dort blockiert sein. Three.js wird von jsDelivr geladen; eine Internetverbindung ist erforderlich.

## Mobile Hinweise
- Safari auf aktuellem iOS und aktuelle Android-Browser werden als Zielplattformen berücksichtigt.
- Die tatsächliche Darstellung muss nach Bereitstellung über HTTPS auf einem Gerät geprüft werden.
- Der Vollbildmodus auf iOS kann vom Browser selbst kontrolliert werden; die Anwendung meldet dies, statt einen erfolgreichen Vollbildwechsel vorzutäuschen.

## Prüfstatus
- Implementiert: mobile Viewport-, DPR-, Resize- und WebGL-Fehlerbehandlung
- Statisch geprüft: JavaScript-Syntax lokal erfolgreich
- GitHub Actions: mobiler Validierungsworkflow wird separat ausgeführt
- Browser-/iPhone-getestet: ausstehend
- GitHub Pages: letzter bekannter Pages-Run schlug fehl, bevor ein Runner zugewiesen wurde; Ursache noch nicht bestätigt
- Veröffentlicht: nein

## Abgrenzung
Inseln, Schiffe, Gebäude und Hafenobjekte sind in dieser Mobile-Ocean-Basis bewusst nicht enthalten. `main` bleibt unverändert.
