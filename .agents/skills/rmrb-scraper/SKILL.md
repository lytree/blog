---
name: rmrb-scraper
description: 抓取并解析人民日报电子报的版面目录、文章正文与版面 PDF，或整理为 blog 晨读素材。当用户提到人民日报抓取、电子报解析、晨读素材抓取、paper.people.com.cn 版面解析时使用。不用于人民网普通新闻频道或非电子报数据库抓取。
---

# 人民日报电子报抓取与解析

脚本与技能都在 ly-tree 的 `blog` 子仓库中（本技能位于 `blog/.agents/skills/rmrb-scraper/SKILL.md`）。使用仓库已有的零依赖脚本 `blog/scripts/fetch-rmrb.js`（在 `blog/` 内为 `scripts/fetch-rmrb.js`；Node.js >= 18，CommonJS，仅用内置 `fetch` / `fs` / `path`），不要重复编写同功能爬虫。文档依据为 `blog/README.md` 的「人民日报电子报抓取脚本」与「两套排版模板」章节。在其它工作区使用本技能时，先切到或定位 ly-tree 的 `blog` 子仓库，再按下面路径执行。

## 路径约定

以下两种运行方式等价，注意工作目录：

- 在仓库根目录 `lytree`：直接运行 `node blog/scripts/fetch-rmrb.js [日期|latest] [选项]`。
- 在 `blog/` 子仓库目录：运行 `npm run fetch:rmrb -- [日期|latest] [选项]`（`--` 不能省略），或 `node scripts/fetch-rmrb.js ...`。

不传日期或传 `latest` 时抓取官网最新一期；默认输出根目录固定为 `blog/output/rmrb/<YYYY-MM-DD>/`（相对于脚本位置解析，与执行 cwd 无关），已加入 `blog/.gitignore`，不要放进 `source/_posts/`。

## 参数速查

| 参数 | 说明 |
| --- | --- |
| 位置参数 `[日期\|latest]` | 支持 `YYYY-MM-DD`、`YYYY/MM/DD`、`YYYYMMDD`；省略即最新一期 |
| `-p, --pages 05,09` | 只抓指定版面（1～2 位数字均可，自动补齐前导零），默认全部版面 |
| `-k, --keyword <词>` | 按列表标题关键词过滤（不区分大小写） |
| `-l, --list` | 只打印版面与文章标题/链接，不抓正文、不写文件 |
| `-o, --out <目录>` | 自定义输出根目录 |
| `-c, --concurrency <n>` | 并发请求数，1～10，默认 3；保持默认或更低，避免给源站造成压力 |
| `--delay <ms>` | 每次请求后的间隔，默认 150 |
| `--timeout <ms>` | 单次请求超时，默认 15000（最小 1000） |
| `--pdf` | 同时下载所选版面的版面 PDF 到 `<日期>/pdf/` |
| `-h, --help` | 输出完整帮助 |

正常输出文件：

- `articles.json`：结构化素材，字段为顶层 `{ date, source, fetchedAt, pages, articles }`，每篇含 `page`、`pageTitle`、`title`、`introtitle`、`subtitle`、`author`、`dateText`、`url`、`paragraphs[]`。
- `articles.md`：按版面分组的可读 Markdown 汇编。
- 脚本自动跳过标题以 `本版责编` 开头的条目，并对同一 URL 跨版面去重。

## 标准工作流

### 1. 找选题 / 用户未明确要全文时

先用目录模式确认当天有哪些文章，不要一上来下载全版正文：

```powershell
node blog/scripts/fetch-rmrb.js --list -p 05
node blog/scripts/fetch-rmrb.js 2026-12-03 --list -k 人民时评
```

将候选标题与链接简要列出，让用户挑选或确认后再抓正文。

### 2. 抓正文 / PDF 素材

```powershell
# 指定日期单版面正文
node blog/scripts/fetch-rmrb.js 2026-12-03 -p 05

# 旧版日期 + 多版面 + PDF
node blog/scripts/fetch-rmrb.js 2024-11-30 -p "05,09" --pdf
```

抓完检查 `articles.json`：文章数是否符合预期、目标篇目的 `paragraphs` 非空。`author`、`introtitle`、`subtitle` 可能为空字符串（集体署名或肩副题缺失属正常情况），不要当成解析失败；单篇重试耗尽后脚本会保留其余成功结果并以退出码 1 结束，可针对失败篇目重跑。

### 3. 需要生成博客晨读文章时

只有当用户明确要求写成博客/晨读文章时，才在 `blog/source/_posts/YYYY/MM/DD/<拼音slug>.md` 落稿；否则只交付 `output/rmrb` 素材并说明版权限制。

落稿时遵守 `blog/README.md` 与 `blog/scaffolds/shenlun.md` 的最新约束（先读 scaffold 顶部注释再写）：

- 晨读固定使用 `shenlun` 模板（`.rb` 包裹、`.rb-*` 类名，样式来自 `source/css/shenlun.css`），不要与 `chengyu` 混用。
- frontmatter 参考近期成品 `blog/source/_posts/2026/12/26/` 下的晨读文章：`categories: "申论"`，`tags` 包含 `"申论"`、`"人民日报晨读"` 和文章主题词；`date` 常用报纸日期次日 `20:00:00`（例如 12 月 25 日报纸对应 12 月 26 日发布），也可按用户指定日期。
- 来源行示例：`<p class="rb-src">《人民日报》2026 年 12 月 3 日 · 第 05 版 · 孟繁哲</p>`（作者为空时省略最后的作者段，版次补前导零）。
- 正文段放进 `.rb-pair` 左侧 `<p class="rb-p"><span class="rb-num">①</span>原文</p>`，右侧 `.rb-note` 写解读。原文字句保持与 `paragraphs` 一致，不擅自改写；左右旁注只做拆解。
- 硬规则：二、三级标题必须手写 `id`（纯 HTML 标题 Hexo 不会自动生成锚点）；全篇只有一个 `.rb-sheet`；`.rb-badge` 只能放在 `.rb-sub` 内；通栏内容用 `.rb-sec` 让开右栏。
- 写完后在 `blog/` 下运行 `npm run build` 验证 Hexo 构建通过。

### 4. 需要生成逻辑成语文章时

逻辑成语与当日晨读配套发布，只在用户明确要求时落稿：

- 文件放在 `blog/source/_posts/YYYY/MM/DD/luoji-chengyu-MMDD.md`（`MMDD` 为报纸日期，博客日期为报纸日期次日），`date` 用报纸日期次日 `21:10:00`。
- 固定使用 `chengyu` 模板（`.cx` 包裹、`.cx-*` 类名，样式来自 `source/css/chengyu.css`），不要与 `shenlun` 混用。
- frontmatter：`title: 逻辑成语｜N 条晨读原句与 M 个高频词条`、`categories: "逻辑成语"`、`tags: ["申论","逻辑成语","成语辨析","素材积累"]`。
- **句子和词条不限定条数**：不凑固定的 16 条原句 / 32 个词条 / 16 组辨析，也不要求每天数量一致；根据当天报纸中真正有积累价值的内容和公考常见考点决定取舍，宁缺毋滥。标题、`cx-meta` 中的统计按实际数量填写，如「15 条原句 · 27 个词条 · 9 组辨析」。
- **按公考常见情况整理**，优先收录：
  - 行测逻辑填空高频成语、易混实词：给出释义、侧重、文中义，易混时补辨析（看词性、对象、搭配、感情色彩、语义轻重、侧重点）。
  - 申论规范表达：治理、经济、民生、文化、生态、党建等领域的常用词与四字短语（如新质生产力、营商环境、基层治理、因地制宜、守正创新等），标注文中用法和适用场景。
  - 时政与公文语境：总书记讲话、中央文件、评论文章中的固定表述和关键提法，保留原文语境。
- 原句从当日《人民日报》各版面摘录，保持原文字句和标点，不擅自改写；可长可短，优先选择语义完整、能体现词语用法的句子。
- 可按公考用途分组（如「成语辨析」「申论规范词」「时政热词」），用 `.cx-h2` + `.cx-sec` 通栏分节，`h2`/`h3` 必须手写 `id`；也可保持原句对照体例，不强制统一章节。
- 词条字段统一用 `<b>标签：</b>` 开头；`<p class="cx-diff"><b>辨析：</b>…</p>` 只在存在易混、易错点时写，不硬凑辨析。词条之间不要手写 `<hr>`，相邻 `.cx-ent` 会由样式自动加虚线。
- 写完后在 `blog/` 下运行 `npm run build` 验证 Hexo 构建通过。

## 修改脚本或排查解析问题时的已知规则

- **新版路径（2024-12-01 起）**：版面 `https://paper.people.com.cn/rmrb/pc/layout/YYYYMM/DD/node_XX.html`，文章 `.../pc/content/YYYYMM/DD/content_<id>.html`。
- **旧版路径（此前日期）**：版面 `https://paper.people.com.cn/rmrb/html/YYYY-MM/DD/nbs.D110000renmrb_XX.htm`，文章同目录 `nw.D110000renmrb_<日期>_<序号>-<版次>.htm`。更早历史（尤其 2019 年以前）官网可能返回 403 或未收录。脚本在主路径返回 404 时会自动尝试另一套路径。
- **最新一期入口**：`pc/layout/index.html` 的 `#list li a` 只给 `YYYYMM/DD/node_XX.html` 版面入口，需再读 `node_01.html` 才能拿到带栏目名的版面导航与文章列表。
- **列表来源**：文章链接只取 `<ul class="news-list">` 内的 `<a>`，并过滤 `content_<id>.html`（新版）或 `nw.*.htm`（旧版），不要取全页 `<Area>` 热区链接替代目录列表。
- **旧版 HTML 不规整**：常见单引号或无引号属性（`href=./nbs...`、`id=ozoom`）和大写标签（`<DIV>`、`<P>`）。写正则解析属性要用 `getAttr` 的三种引号兼容形式；含嵌套 `<div>` 的容器要用配对深度的 `extractTagBlock`，不要用非贪婪 `.*?<\/div>`。
- **正文块**：优先提取 `<!--enpcontent-->` 与 `<!--/enpcontent-->` 之间的 `<p>` 段落；缺失时再回退到 `#ozoom` 容器。同时清理 `<script>`、`<style>` 与 HTML 注释。
- **署名陷阱**：`<p class="sec">` 开头有一段被注释掉的 `<span class="date">`。必须先删除 HTML 注释，再按 `<span class="date">` 切出前面的作者文本，否则作者会错误变成 `人民日报` 或空字符串。也可在存在时回退到 `enpproperty` 元数据里的 `<author>`。
- **版面栏目名**：旧版 `.ban` 文本有时只写「要闻」而导航链接文本更准，版面标题取版面导航链接文字并规范成 `XX版：栏目`。
- **HTTP 403 / 404**：不存在或未上线的日期返回 404 属预期，直接告知用户；不要把未来日期当脚本故障重试。抓取请求需保留浏览器 `User-Agent`。

## 版权边界

人民日报电子版页面明确声明内容仅供阅读、学习研究使用。抓取的原文默认只作本地晨读学习素材；用户未要求发布时不要写入 `_posts`，更不要将整期原文无解读直接发布或用于商业用途。
