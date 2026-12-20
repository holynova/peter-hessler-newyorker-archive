# Design System — Peter Hessler × The New Yorker Archive

## Visual World
**Reporter's Field Folio & Broadsheet Specimen**: A two-surface archival reading environment pairing **Warm Archival Rag (`#F5F1E8`)** for chronological indexing and reading dossiers with **Press Ink Darkroom (`#141311`)** for the books & Chinese translation constellation.

## Color Tokens
- `--bg-rag`: `#F5F1E8` (primary reading ground)
- `--bg-rag-elevated`: `#FAF7F0` (inputs, dossier boxes, tabs)
- `--bg-rag-tint`: `#EBE5D8` (ledger table header, metadata mats)
- `--bg-darkroom`: `#141311` (book lineage & translation directory)
- `--ink-primary`: `#141311`
- `--ink-secondary`: `#4A463E`
- `--ink-muted`: `#736D63`
- **Era Ink System**:
  - China I (2000–2010): `#B83B28` (Cinnabar Seal Vermilion)
  - Colorado I (2010–2011): `#9A6518` (Uranium Ochre)
  - Egypt (2011–2019): `#1D4F7A` (Nile Cobalt)
  - China II (2020–2023): `#285C4D` (Sichuan Celadon)
  - America II (2024–2026): `#9E442A` (Canyon Rust)

## Typography
- Display / Magazine Headlines: `Source Serif 4` + `Noto Serif SC`
- Magazine Rubrics: `Baskervville` (italic)
- Archival UI Controls: `Public Sans`
- Dates, Issue Numbers, Word Counts (`tabular-nums`): `JetBrains Mono`

## Signature Interactions
1. **27-Year Chronology Skyline**: All 89 dispatches rendered proportionally by word count across 2000–2026, distinguishing print issues vs. web-only dispatches and translation availability, with live hover specimen inspector.
2. **Global Print vs. Web Headline Toggle**: Switches all 89 rows between *The New Yorker* print magazine cover headlines and web headlines, surfacing the 18 divergent pairs.
3. **Slide-over Archival Reading Dossier**: Keyboard-navigable (`←` / `→` / `Esc`) dossier with URL hash deep-linking (`#NYR-XX`), side-by-side headline diff, and verified Chinese translation links.
