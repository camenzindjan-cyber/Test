# GitHub-Entwicklungs- und Diagnoseplan

**Geltungsbereich:** Repository `camenzindjan-cyber/Test` und – soweit ausdrücklich übernommen – weitere GitHub-Projekte.  
**Zweck:** Fehlerursachen systematisch ermitteln, unnötige Wiederholungen vermeiden und Änderungen nachvollziehbar sowie sicher durchführen.

## 1. Verbindliche Grundsätze

1. Vor jeder Änderung den aktuellen Repository-Zustand prüfen.
2. Bestehende Dateien, Branches, Workflows, Berechtigungen und relevante Testergebnisse untersuchen.
3. Keine Ursache als bestätigt darstellen, solange sie nicht durch Logs, Statusdaten oder reproduzierbare Tests belegt ist.
4. Keine Änderungen an `main`, geschützten Daten oder produktiven Umgebungen ohne ausdrückliche Freigabe.
5. Experimente zuerst in einem separaten Branch oder Test-Repository durchführen.
6. Nur notwendige Dateien ändern. Keine kosmetischen Versionssprünge und keine unbegründeten Umbauten.
7. Vollständige geänderte Dateien bereitstellen; keine ausgelassenen Codebereiche.
8. Keine Tokens, Passwörter oder privaten Schlüssel in Quellcode, Commits oder Logs speichern.
9. GitHub-hosted Runner verwenden. Keine Self-hosted Runner einrichten.
10. Merge, Release oder Veröffentlichung nur nach ausdrücklicher Zustimmung.

## 2. Repository-Trennung

| Repository | Zweck |
|---|---|
| `Test` | Isoliertes Labor für GitHub Actions, Runner, Berechtigungen und Diagnoseabläufe |
| `kanton-zug-3d` | Eigenständiges Entwicklungsprojekt; Änderungen erfolgen nach dessen Projektregeln |

Ergebnisse aus dem Testlabor dürfen nicht automatisch auf andere Repositories übertragen werden. Vor einer Übernahme müssen deren Einstellungen und Voraussetzungen separat geprüft werden.

## 3. Standardablauf für jede Aufgabe

### Schritt 1 – Bestandsaufnahme
- Repository und Standard-Branch feststellen.
- Aktuellen Branch und letzten Commit feststellen.
- Relevante Dateien und Workflow-Konfigurationen lesen.
- Branch-Schutz, Actions-Berechtigungen und verfügbare Runner-Informationen prüfen, soweit zugänglich.
- Bereits vorhandene Fehler und frühere Lösungsversuche berücksichtigen.

### Schritt 2 – Fehleranalyse
- Exakte Fehlermeldung, Run-ID, Job-ID und Zeitpunkt sichern.
- Workflow-Run, Jobs, Steps und Logs auslesen.
- Feststellen, ob ein Runner zugewiesen wurde und ob überhaupt ein Step gestartet ist.
- Fehler in Kategorien einordnen: Konfiguration, Berechtigung, Runner-Zuweisung, Abhängigkeit, Quellcode oder externe Plattform.
- Unbekannte Ursachen ausdrücklich als unbestätigt markieren.

### Schritt 3 – Änderungsplan
Vor der Umsetzung festhalten:
- vermutete bzw. bestätigte Ursache,
- Ziel der Änderung,
- betroffene Dateien,
- erwartetes Prüfergebnis,
- Risiken und Rücksetzweg.

### Schritt 4 – Isolierte Umsetzung
- Eigenen, beschreibenden Branch verwenden.
- `main` unverändert lassen.
- Änderungen klein und nachvollziehbar halten.
- Commit-Nachricht mit konkretem Änderungszweck erstellen.

### Schritt 5 – Prüfung
- Syntax und Struktur prüfen.
- Workflow-Konfiguration auf Trigger, Berechtigungen und Runner-Label prüfen.
- Automatische Tests ausführen.
- Tatsächliche Runner-Zuweisung, Job-Steps und Logs kontrollieren.
- Nur Tests als bestanden kennzeichnen, deren erfolgreiche Ausführung nachgewiesen ist.

### Schritt 6 – Ergebnis und Freigabe
- Geänderte Dateien und Commit dokumentieren.
- Testergebnisse mit Run- und Job-Referenzen festhalten.
- Offene Punkte und Einschränkungen nennen.
- Pull Request zur Prüfung verwenden, wenn sinnvoll.
- Nicht selbstständig mergen oder veröffentlichen.

## 4. Regel gegen wiederkehrende Fehler

Ein fehlgeschlagener Test wird nicht blind wiederholt.

Vor einem erneuten Lauf:
1. Prüfen, ob der vorherige Lauf tatsächlich gestartet wurde.
2. Logs und Job-Metadaten prüfen.
3. Feststellen, ob eine Änderung vorgenommen wurde oder ein transienter Fehler plausibel ist.
4. Den Grund für den erneuten Versuch dokumentieren.
5. Bei unveränderter Ursache nicht einfach denselben Lauf wiederholen.

Ein Fehler gilt erst als behoben, wenn ein passender Test nach der Korrektur erfolgreich ausgeführt wurde. Ein fehlender Logzugriff ist kein Beweis für eine bestimmte Fehlerursache.

## 5. GitHub Actions und Runner – Diagnosefolge

Für Runner-Probleme wird schrittweise und mit möglichst wenigen Abhängigkeiten getestet:

1. Workflow-Datei und YAML-Struktur prüfen.
2. Trigger und Branch-/Path-Filter prüfen.
3. Minimale Berechtigungen festlegen, zunächst beispielsweise `contents: read`.
4. GitHub-hosted Runner mit einem gültigen Label wie `ubuntu-latest` verwenden.
5. Zunächst nur einfache Shell-Kommandos ausführen; zusätzliche Actions und Abhängigkeiten vermeiden.
6. Run-Status, Job-Zuweisung, Runner-Name, Steps und Logs prüfen.
7. Erst nach erfolgreichem Minimaltest weitere Diagnose- oder Build-Schritte ergänzen.

Wenn ein Job fehlschlägt, bevor ein Runner zugewiesen oder ein Step gestartet wurde, darf das nicht als Fehler des Projektquellcodes ausgegeben werden. Die Ursache bleibt offen, bis belastbare Hinweise vorliegen.

## 6. Sicherheit und Rücksetzpunkte

- Workflow-Berechtigungen auf das notwendige Minimum begrenzen.
- Keine Secrets an untrusted Pull-Request-Code weitergeben.
- Keine sensiblen Werte in Debug-Ausgaben schreiben.
- Vor größeren Änderungen einen bekannten Commit-SHA als Rücksetzpunkt dokumentieren.
- Änderungen bevorzugt über Branch und Pull Request prüfen.
- Keine Repository-Sichtbarkeit oder Kontoeinstellungen ohne ausdrückliche Zustimmung ändern.

## 7. Statuskennzeichnung

Jede Aufgabe erhält einen oder mehrere klar belegte Status:

| Status | Bedeutung |
|---|---|
| Geplant | Noch nicht umgesetzt |
| Implementiert | Änderung wurde im Repository gespeichert |
| Statisch geprüft | Syntax/Struktur wurde geprüft |
| Automatisch getestet | Ein automatisierter Test wurde tatsächlich ausgeführt |
| Browser-getestet | Im angegebenen Browser tatsächlich ausgeführt |
| GitHub-getestet | GitHub Actions Run wurde tatsächlich ausgeführt und ausgewertet |
| Veröffentlicht | Veröffentlichung wurde tatsächlich durchgeführt |
| Offen | Prüfung oder Umsetzung steht aus |
| Fehlgeschlagen | Ein konkreter Test ist fehlgeschlagen |

Ein grüner Status darf nicht allein aus einer gespeicherten Änderung oder einer erfolgreich angelegten Workflow-Datei abgeleitet werden.

## 8. Fehlerprotokoll

Für jeden relevanten Fehler einen Eintrag führen:

| Feld | Inhalt |
|---|---|
| Fehler-ID | Eindeutige Kennung, z. B. E-001 |
| Datum | Zeitpunkt der Feststellung |
| Repository/Branch | Betroffener Ort |
| Run-/Job-ID | Falls vorhanden |
| Fehlermeldung | Originalmeldung oder präzise Zusammenfassung |
| Ursache | Bestätigt oder ausdrücklich unbestätigt |
| Betroffene Dateien | Exakte Pfade |
| Maßnahme | Durchgeführte Korrektur |
| Prüfnachweis | Test, Run, Logs oder Commit |
| Ergebnis | Bestanden / fehlgeschlagen / nicht prüfbar |
| Status | Offen / behoben / erneut aufgetreten |

## 9. Änderungs- und Testprotokoll

Für jede abgeschlossene Aufgabe dokumentieren:
- Aufgaben-ID und Ziel,
- Branch und Commit-SHA,
- geänderte Dateien,
- kurze Beschreibung der tatsächlichen Änderungen,
- ausgeführte Prüfungen,
- Ergebnisse und Nachweise,
- verbleibende Einschränkungen,
- Rücksetzpunkt.

## 10. Vorlage für einen Arbeitsbericht

```text
Aufgabe:
Repository:
Branch:
Ausgangs-Commit:
Änderungen:
Betroffene Dateien:
Tests:
Testergebnisse:
Run-/Job-IDs:
Fehler und Ursachen:
Offene Punkte:
Rücksetzpunkt:
Status:
Nächster Schritt:
```

## 11. Erster Auftrag für das Repository Test

Der erste Diagnoselauf bleibt bewusst minimal:

1. Ausgangszustand von `Test` dokumentieren.
2. Separaten Diagnose-Branch verwenden.
3. Einen einfachen Workflow für GitHub-hosted Runner anlegen.
4. Mit minimalen Berechtigungen und ohne Secrets starten.
5. Runner-Zuweisung, Job-Steps und Logs auswerten.
6. Ergebnis in diesem Dokument bzw. im Arbeitsbericht festhalten.

Erst wenn der Minimaltest belastbar ausgewertet ist, werden weitere GitHub-Funktionen ergänzt.

---

**Verbindlichkeit:** Dieser Plan ist die technische Arbeits- und Dokumentationsgrundlage für das Testlabor. Übergeordnete Projektanweisungen und Sicherheitsvorgaben haben Vorrang. Bei Unklarheiten wird vor einer riskanten Änderung nachgefragt.
