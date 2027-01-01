# 006 · Food evidence atlas

2026-12-31 · nutrition-gene-stats · Exploratory pilot · No thesis commitment

## Can context-aware retrieval reduce unsupported food claims?

A salmon exposure study and a fish-oil RNA measurement do not identify a salmon-to-RNA effect. The atlas classifies six endpoint records from five sources by matching exposure, assay, specimen and timing. This is a working retrieval demo, not a health score.

## Next step

Dual-review trial records and test held-out food families against keyword retrieval. Proposed target is 15 points fewer false matches at no more than five points recall loss.

## Developer handoff

[Experiment](http://127.0.0.1:8776/atlas/poc) · [Thesis](http://127.0.0.1:8776/atlas/thesis) · [References](http://127.0.0.1:8776/atlas/references) · [Map](http://127.0.0.1:8776/map)

Read the [research record](RESEARCH.md) for hypotheses, analysis limits, references and next tests. This exploratory pilot has no confirmed publication or deployment approval.

## Decision log

- 2026-12-31 · A supplied nutrition roadmap provided questions. Only independently sourced human evidence supports results. Illustrative molecular outputs were excluded.
- 2026-12-31 · The owner requested independent project repositories grouped by topic. Preserved this study’s original ID, evidence and limitations. The project now runs on loopback port 8776.
- 2026-12-31 · Added the Codex `setup` prompt and a guided Docker experiment. The helper checks local prerequisites, runs the analysis tests and compares 3 scenarios against the bundled pilot. The research assumptions and next study remain unchanged.
