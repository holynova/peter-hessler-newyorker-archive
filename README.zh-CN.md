<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img width="100%" src="./assets/readme-hero.svg" alt="何伟《纽约客》二十七年全集档案（2000–2026）— 共收录 89 篇（66 篇纸刊、23 篇网刊）">
</p>

收录彼得·海斯勒（何伟 / Peter Hessler）**2000 年至 2026 年**发表于《纽约客》（*The New Yorker*）的全部 **89 篇文章**——严格区分 **66 篇纸刊杂志文章** 与 **23 篇官网专栏**，核对纸刊与网页双标题差异，并交叉索引中文实体译著与公开中译线索。

**在线访问：** https://peter-hessler-newyorker-archive.xiaosang.cc/  
**开源仓库：** https://github.com/holynova/peter-hessler-newyorker-archive

<p align="center">
  <img width="100%" src="./assets/screenshot.png" alt="何伟《纽约客》全集档案网站桌面端截图：含 27 年出版天际线与编年目录">
</p>

## 核心功能

- **二十七年出版天际线（2000–2026）**：按年份堆叠展示纸刊与网刊分布，贯穿五个驻外与写作时期（涪陵与北京早期、科罗拉多、开罗、成都与重返美国），支持悬停预览与点击筛选年份。
- **纸刊 / 网页双标题对照**：支持一键切换纸刊印刷标题（如 *Danger Drive*、*Paperboy*）与官网网页标题，并在单篇档案抽屉中完整保留双标题差异记录。
- **三重视角视图**：提供「编年目录」、可按日期/词数排序的「期号总表」，以及收录《江城》《甲骨文》《寻路中国》《奇石》《埃及的革命考古学》《Other Rivers》等简体/繁体版本对照的「译著索引」。
- **单篇档案抽屉与离线分享卡**：支持通过深链接（如 `/#NYR-88`）直达单篇档案抽屉与《纽约客》官网原文/当期目录，并可在浏览器端离线生成 `1080px` 高清 PNG 分享卡片与二维码。
- **零抖动排版与慢网优化**：采用自托管 `font-display: optional` 字体与固定比例媒体占位框，在慢网速冷加载与筛选交互中实现 `CLS = 0`。

## 本地运行

使用 React 19、TypeScript 与 Vite 构建（默认使用 `pnpm`）：

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
```

## 扫码打开

<p align="left">
  <img width="148" src="./assets/qr.png" alt="扫码打开 https://peter-hessler-newyorker-archive.xiaosang.cc/">
</p>

> 档案期号、词数、刊名及译著线索均依据 `newyorker.com`、`peterhessler.net` 与公开出版记录核验整理；版权文章正文保留跳转官方原文页面阅读。
