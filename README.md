<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img width="100%" src="./assets/readme-hero.svg" alt="Peter Hessler in The New Yorker Archive (2000–2026) — 89 dispatches, 66 print issues, 23 online columns">
</p>

An editorial archival index covering all **89 pieces** published by Peter Hessler (何伟) in *The New Yorker* between **2000 and 2026**—distinguishing **66 print magazine dispatches** from **23 web-only columns**, tracking print-vs-online headline differences, and cross-referencing verified Chinese book editions and public translations.

**Live Archive:** https://peter-hessler-newyorker-archive.xiaosang.cc/  
**Repository:** https://github.com/holynova/peter-hessler-newyorker-archive

<p align="center">
  <img width="100%" src="./assets/screenshot.png" alt="Screenshot of Peter Hessler in The New Yorker Archive showing the 27-year chronology skyline and ledger">
</p>

## What Is Included

- **27-Year Chronology Skyline (2000–2026):** Stacked year-by-year print and web cadence bars across five geographical periods (China 1999–2007, Colorado, Egypt, Chengdu, and return to America), with hover previews and click-to-filter years.
- **Dual Headline Parity:** Switch seamlessly between print magazine titles (*Danger Drive*, *Paperboy*) and online titles (*Why Doesn’t Anyone Want to Fix One of America’s Scariest Roads?*, *The Paperboy’s Secret*), with side-by-side diffs inside every article dossier.
- **Three Complementary Views:** Broadsheet Chronological Ledger, Sortable Issue & Word-Count Matrix, and Verified Chinese Translation & Book Cross-Index (*River Town*, *Oracle Bones*, *Country Driving*, *Strange Stones*, *The Buried*, *Other Rivers*).
- **Reading Dossier & Offline Share Cards:** Deep-linked article dossiers (`/#NYR-xx`) linking directly to official `newyorker.com` originals and issue tables of contents, plus client-side `1080px` PNG share cards with offline QR codes.
- **Zero-Shift Slow-Network Loading:** Self-hosted `font-display: optional` webfonts, aspect-ratio reserved media plates, and tabular numeric controls eliminate cumulative layout shift (`CLS = 0`).

## Local Development

Built with React 19, TypeScript, and Vite using `pnpm`:

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
```

## Scan to Open

<p align="left">
  <img width="148" src="./assets/qr.png" alt="QR code for https://peter-hessler-newyorker-archive.xiaosang.cc/">
</p>

> All bibliographic dates, headlines, and translation attributions are compiled from public `newyorker.com` records, `peterhessler.net`, and published Chinese editions. Copyrighted magazine texts remain linked to their official publisher pages.
