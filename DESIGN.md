# Design System — Peter Hessler × The New Yorker Archive

## Visual World
**Warm Paper Broadsheet Specimen**: A single unified archival reading surface (`#F5F1E8`) pairing high-contrast press ink (`#141311`), calm secondary ink (`#4A463E`), WCAG-compliant muted metadata (`#635D54`), and one editorial vermilion accent (`#B83B28`), structured on a strict `4px` Gestalt spacing scale (`tokens.css`).

## Typography
- Display / Magazine Headlines: `Source Serif 4` + zero-wait `Songti SC` / `STSong`
- Magazine Rubrics: `Baskervville` (italic)
- Archival UI Controls: `Public Sans`
- Dates, Issue Numbers, Word Counts (`tabular-nums`): `JetBrains Mono`

## Navigation & Core Flows
1. **Masthead (`52px`)**: Brand mark left, 3 tabs (`编年目录` · `期号总表` · `译著索引`) center, Share Card dialog trigger right.
2. **27-Year Chronology Skyline**: All 89 dispatches rendered proportionally by word count across 2000–2026 (`66` print vs `23` web outlined; crimson bars mark verified translations), with a reserved fixed-height hover readout (`0px` shift).
3. **Inline Utility Bar**: Search (`Cmd/Ctrl + K`), era filter, format filter (`全部 / 纸刊 / 网刊`), translation toggle, print-vs-web headline toggle mapped directly beside the list it updates, and reserved count/reset slot.
4. **Broadsheet Ledger, Matrix & Translation Index**: Each tab owns one focused surface (`编年目录`, sortable `期号总表`, `译著索引` with collapsible book link lists and direct online translation rows).
5. **Slide-Over Dossier (`#NYR-xx`)**: Deep-linked drawer with `←` / `→` / `Esc` navigation, reserved `240px`/`180px` image frame, bilingual summary, book/translation links, and offline `1080px` PNG share card export.
