# Diagnoseprotokoll – GitHub-hosted Runner

## D-001 – Erster Runner-Smoke-Test

- Datum: 2026-12-15
- Repository: `camenzindjan-cyber/Test`
- Branch: `diagnostic/github-hosted-runner`
- Workflow: `.github/workflows/runner-diagnostic.yml`
- Runner-Label: `ubuntu-latest`
- Workflow-ID: `455719007`
- Workflow-Status: `active`

### Lauf 1 – Push-Trigger

- Run-ID: `49657428073`
- Job-ID: `152946558415`
- Commit: `ddeb2d69bb007b911aae7db48eeae3674e85d3cf`
- Event: `push`
- Ergebnis: **success**
- Runner: GitHub-hosted Ubuntu, Image `ubuntu-26.04`, Architektur `X64`.
- Runner-Version: `2.338.2`.
- Steps: Setup, Runner-Zuweisung und Shell/OS-Prüfung vollständig erfolgreich.
- Logs bestätigen Linux, Bash und Ausführung auf `/home/runner/work/Test/Test`.
- Token-Berechtigungen im Job: `Contents: read`, `Metadata: read`.

### Lauf 2 – Pull-Request-Trigger

- Pull Request: [#1 – Draft: GitHub-hosted Runner Diagnose](https://github.com/camenzindjan-cyber/Test/pull/1)
- Run-ID: `49659191622`
- Job-ID: `152952816470`
- Event: `pull_request`
- Ergebnis: **success**
- Runner: GitHub-hosted Ubuntu, Image `ubuntu-26.04`, Architektur `X64`.
- Runner-Version: `2.338.2`.
- Steps: Setup, Runner-Zuweisung und Shell/OS-Prüfung vollständig erfolgreich.
- Logs bestätigen Linux, Bash und Ausführung auf `/home/runner/work/Test/Test`.
- Token-Berechtigungen im Job: `Contents: read`, `Metadata: read`.

### Bewertung

- Push-Trigger: bestanden.
- Pull-Request-Trigger: bestanden.
- GitHub-hosted Runner-Zuweisung: in beiden Läufen nachgewiesen.
- Shell-Ausführung: in beiden Läufen nachgewiesen.
- Workflow-Logs: in beiden Läufen ausgelesen.
- Die erste Abfrage der Workflow-Runs lieferte zunächst 0 Einträge; spätere Abfragen zeigten den erfolgreichen Push-Lauf. Das war ein vorübergehender Sichtbarkeits-/Abfragezeitpunkt und kein nachgewiesener Workflow- oder Runnerfehler.
- Es gibt in diesem Test keinen Hinweis auf ein grundsätzliches Problem mit GitHub-hosted Runnern oder den allgemeinen Actions-Berechtigungen des Test-Repositories.

### Sicherheits- und Freigabestatus

- `main` wurde nicht verändert oder gemergt.
- Pull Request #1 bleibt Draft und offen.
- Keine Secrets verwendet.
- Ausschließlich GitHub-hosted Runner verwendet.
- Workflow-Berechtigungen auf `contents: read` beschränkt.

### Ergebnisstatus

**GitHub-getestet: erfolgreich** für den isolierten Minimalworkflow im öffentlichen Repository `Test`.

Dieser Nachweis beweist nicht automatisch, dass die Actions-Einstellungen oder Abrechnung im privaten Repository `kanton-zug-3d` identisch sind. Dort muss der ursprüngliche Fehler separat anhand der dortigen Einstellungen und Runs untersucht werden.

