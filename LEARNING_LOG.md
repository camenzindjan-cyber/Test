# Lern- und Umsetzungsprotokoll

## L-001 – Erste einfache CI-Pipeline

- Repository: `camenzindjan-cyber/Test`
- Branch: `learning/first-ci-pipeline`
- Ausgangspunkt: Branch `diagnostic/github-hosted-runner`
- Ziel: Einen minimalen Quellcode-Test lokal im Workflow ausfuehren.
- Geplante Dateien:
  - `src/hello.sh`
  - `tests/test_hello.sh`
  - `.github/workflows/ci.yml`
  - `LEARN_GITHUB_ACTIONS.md`
- Sicherheitsrahmen: GitHub-hosted Runner, `contents: read`, keine Secrets.
- Ruecksetzpunkt: letzter Commit des Branches `diagnostic/github-hosted-runner` zum Zeitpunkt der Branch-Erstellung.
- Status vor CI-Ausfuehrung: Dateien werden erstellt; automatische Pruefung steht aus.
