# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React 19 + TypeScript static web application managed with pnpm, optimized for client-side multi-facet archival filtering, chronological visualization, and Cloudflare static deployment.

## Users

Chinese and bilingual literary nonfiction readers who have read Peter Hessler's (何伟) published books (*River Town*, *Oracle Bones*, *Country Driving*, *Strange Stones*, *The Buried*, *Other Rivers*) and want an authoritative, verifiable catalog of all his *New Yorker* magazine dispatches and online columns from 2000 to 2026, including exact print issue dates, print-vs-online headline differences, book cross-references, and verified Chinese translation links.

## Product Purpose

Provide a complete, primary-source-verified editorial archive of all 89 Peter Hessler pieces published by *The New Yorker* (2000–2026), making every print issue, web-only column, Chinese book inclusion, and public Chinese translation discoverable in seconds without fabrication or unverified claims.

## Positioning

Unlike fragmented reading lists or AI summaries that mix up book chapters with magazine dispatches or invent translation titles, every record in this archive is traced directly to `newyorker.com` contributor and article metadata, distinguishes print magazine issues from web-only columns, preserves print-vs-online headline changes, and separates verified published book chapters from independent public Chinese translations or untranslated English originals.

## Operating Context

Visitors browse chronologically across 27 years, filter by correspondent era, geography, format (print vs. web-only), and Chinese translation availability, inspect individual dispatches in a slide-over dossier drawer, and cross-reference articles against Hessler's six major books.

## Capabilities and Constraints

- Contains all 89 articles from `newyorker.com/contributors/peter-hessler` (July 2000 – October 2026).
- Every date, issue number, rubric, word count, and URL comes from primary `newyorker.com` page metadata.
- Chinese translation records only cite verified published books (*Strange Stones / 奇石*, *Oracle Bones / 甲骨文*, *Country Driving / 寻路中国*, *The Buried / 埃及的革命考古学*, *Other Rivers / 別江*) and verified public translation URLs (e.g., 喷嚏网, 端传媒, 凤凰网文化, 观察者网, 独立中文笔会, 腾讯新闻, 豆瓣). Articles without a verified public translation are explicitly marked as untranslated / English-only.

## Evidence on Hand

- Primary metadata scraped from `https://www.newyorker.com/contributors/peter-hessler` and all 89 article pages (`details_all_89_enriched.json`).
- Book censorship & Chinese edition notes from `https://www.peterhessler.net/`.
- Verified public Chinese translation URLs and translator credits collected from primary web pages.

## Product Principles

1. Zero fabrication: every issue date, word count, book inclusion, and translation link must trace to a verified primary source.
2. Print-first editorial clarity: preserve the distinction between *New Yorker* print issue dates/headlines and online publication dates/headlines.
3. Instant archival discovery: move effortlessly between the 27-year chronology skyline, broadsheet ledger, compact matrix, and book constellation.
4. Reading-room ergonomics: bilingual Chinese/English typography tuned for sustained scholarly browsing on desktop and mobile.
