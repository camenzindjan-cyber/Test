# Lernprojekt: erster CI-Ablauf

Dieses Lernprojekt zeigt den kleinstmoeglichen Entwicklungszyklus:

1. Quelldatei unter `src/` aendern.
2. Test unter `tests/` ausfuehren: `bash tests/test_hello.sh`.
3. Aenderung in einem eigenen Branch committen und pushen.
4. GitHub Actions fuehrt denselben Test automatisch aus.
5. Pull Request pruefen; erst nach ausdruecklicher Freigabe mergen.

## Was CI bedeutet

Continuous Integration (CI) fuehrt bei neuen Aenderungen automatisch festgelegte Pruefungen aus. Ein gruener Lauf bedeutet nur, dass genau diese konfigurierten Pruefungen bestanden wurden.

## Sicherheitsregeln

- GitHub-hosted Runner (`ubuntu-latest`), keine Self-hosted Runner.
- Keine Secrets oder Tokens erforderlich.
- Workflow-Berechtigung: nur `contents: read`.
- `main` bleibt unangetastet, bis ein Pull Request ausdruecklich freigegeben wird.
