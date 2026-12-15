# Miami 3D – Datenquellenprüfung

**Status:** Quellen identifiziert, noch keine Daten heruntergeladen oder integriert  
**Branch:** project/miami-3d-prototype

## 1. Ziel

Für die Miami-3D-Karte werden getrennte, nachvollziehbare Quellen für Gebäude, Strassen, Gelände, Küste, Wasser, Vegetation und Luftbilder benötigt.

Vor der Verwendung eines Datensatzes müssen mindestens geprüft werden:
- räumliche Abdeckung und Aktualität;
- Koordinatenreferenzsystem und Höhenbezug;
- Geometriequalität und Attribute;
- Download- und API-Bedingungen;
- Lizenz, Attribution und Weitergaberechte;
- kommerzielle Nutzung und Einbindung in itch.io;
- Caching, Offline-Nutzung und mögliche Zugangsschlüssel.

Eine offene Downloadmöglichkeit allein bedeutet nicht automatisch, dass ein Datensatz ohne Bedingungen weiterverteilt werden darf.

## 2. Offizielle Kandidaten

### Miami-Dade County Open Data Hub
URL: https://opendata.miamidade.gov/

Auf dem Portal werden maschinenlesbare räumliche und tabellarische Datensätze angeboten. Kategorien umfassen unter anderem:
- Buildings: planimetrische Gebäude und Modelle;
- Imagery: Luftbilder und Bilddaten;
- Hydrology: Wasser, Kanäle und Gewässer;
- Infrastructure und Transportation: Strassen, Verkehr und Häfen;
- Parks, Boundaries und Planning.

**Status:** Sehr wichtige Quelle für den übergreifenden Kartenbereich. Konkrete Layer, Metadaten und Nutzungsbedingungen sind noch zu prüfen.

### City of Miami GIS Open Data
URL: https://gis.miami.gov/gisapps/

Das Portal verlinkt die öffentliche GIS-Open-Data-Plattform der Stadt und verschiedene Fachkarten, darunter Strassen, Zoning und Stadtinformationen.

**Status:** Ergänzende Quelle für Daten innerhalb der Stadtgrenzen von Miami. Für Miami Beach und weitere Gemeinden reicht sie allein nicht aus.

### NOAA Digital Coast – Miami-Dade Elevation
URL: https://coast.noaa.gov/digitalcoast/data/coastallidar.html

NOAA Digital Coast bietet Küsten-LiDAR-Daten, digitale Höhenmodelle und Punktwolken in unterschiedlichen Formaten. Im Datenkatalog sind unter anderem Miami-Dade-Datensätze aus 2018 und 2021 aufgeführt.

**Status:** Kandidat für Gelände- und Höhenmodelle. Datum, vertikales Bezugssystem, Auflösung, Abdeckung und konkrete Downloadbedingungen müssen für den gewählten Datensatz geprüft werden.

## 3. OpenStreetMap – wichtige Einschränkung

OpenStreetMap-Rohdaten und die von der OpenStreetMap Foundation betriebenen Kartenkachelserver sind nicht dasselbe.

Die Standard-Rasterkacheln unter `tile.openstreetmap.org`:
- benötigen sichtbare Attribution;
- müssen die Server-Caching-Regeln beachten;
- dürfen nicht massenhaft heruntergeladen oder als Offline-Kachelpaket verteilt werden;
- sind nicht als Offline-Kartenquelle für ein mitgeliefertes Stadtpaket geeignet.

Daher werden die Standard-OSM-Kachelserver nicht als dauerhafte Datenquelle für ein öffentlich verbreitetes itch.io-Paket oder für vorab heruntergeladene Miami-Kachelarchive eingeplant.

Wenn OSM-Daten verwendet werden, wird eine geeignete Rohdaten- oder Vektorkachelquelle mit passender Lizenz und zulässiger Weitergabe separat ausgewählt.

Policy: https://operations.osmfoundation.org/policies/tiles/

## 4. Geplante Layer-Zuordnung

| Layer | Vorrangig zu prüfen | Status |
|---|---|---|
| Gebäudegrundrisse / Gebäudemodelle | Miami-Dade Open Data Hub | Offen |
| Strassen / Wege | Miami-Dade Open Data Hub, City GIS | Offen |
| Gelände / Höhenmodell | NOAA Digital Coast | Offen |
| Küstenlinie / Hydrologie | Miami-Dade Open Data Hub, NOAA | Offen |
| Luftbilder | Miami-Dade Open Data Hub | Offen |
| Vegetation / Parks | Miami-Dade Open Data Hub, City GIS | Offen |
| Verkehrsdaten | Miami-Dade Transportation-Datensätze | Offen |
| Passanten / Animationen | Eigenständige Simulation; keine Personendaten erforderlich | Offen |

## 5. Datenimport-Regeln

- Originaldateien unverändert archivieren und Quelle/Datum/Metadaten protokollieren.
- Verarbeitung in reproduzierbaren Schritten durchführen.
- Koordinaten- und Höhenbezug vor der Geometrieerzeugung vereinheitlichen.
- Fehlerhafte oder unvollständige Geometrien nicht stillschweigend reparieren.
- Für jedes verarbeitete Paket Herkunft, Lizenz, Version und Prüfergebnis dokumentieren.
- Keine grossflächigen Tile-Downloads von Diensten ausführen, deren Richtlinien dies untersagen.

## 6. Nächster Schritt

Zuerst im Miami-Dade-Open-Data-Hub konkrete Gebäude-, Strassen- und Hydrologie-Layer auswählen und deren Metadaten/Lizenzen auswerten. Parallel den passenden NOAA-Höhen-Datensatz für den geplanten Küstenbereich prüfen.

## Quellen
- Miami-Dade Open Data Hub: https://opendata.miamidade.gov/
- Miami-Dade GIS Data Service: https://www.miamidade.gov/global/service.page?Mduid_service=ser1468850841882434
- City of Miami GIS Portal: https://gis.miami.gov/gisapps/
- NOAA Coastal Topographic LiDAR: https://coast.noaa.gov/digitalcoast/data/coastallidar.html
- NOAA Elevation Raster Catalog: https://coast.noaa.gov/htdata/raster2/elevation/
- OpenStreetMap Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
