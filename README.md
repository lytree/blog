# blog

杨 ◦ 柳 · 日常随笔站点 —— 基于 **Hexo 8 + Butterfly 5**，记录平淡生活里的微光。

源码：[github.com/lytree/blog](https://github.com/lytree/blog) · 站点：[blog.lytree.top](https://blog.lytree.top/)

## 写作约定

- 文章位于 `source/_posts/`，按 `年/月/` 分目录存放，命名规则为 `/:year/:month/:title.md`。

- 开启 `post_asset_folder`，每篇文章可拥有同名资源目录，图片随文章一起管理。

- 站点信息、永久链接、部署方式在 `_config.yml` 中配置；主题外观、导航、代码块等在 `_config.butterfly.yml` 中配置。

- 独立页面放在 `source/` 下，例如 `source/about/index.md`、`source/music/index.md`。

## 两套排版模板

站点有两套互不干扰的版式，各自一份样式表、一个 scaffold，**同一篇文章只用其中一套**。

| 模板 | scaffold | 样式表 | 类名前缀 | 版式 |
| --- | --- | --- | --- | --- |
| `shenlun` | `scaffolds/shenlun.md` | `source/css/shenlun.css` | `.rb-*` | 纸面卡片，左正文、右旁注，中间一条竖虚线贯通全篇 |
| `chengyu` | `scaffolds/chengyu.md` | `source/css/chengyu.css` | `.cx-*` | 顶部标题区，左原句、右词条旁注，词条之间虚线分隔 |

两个 scaffold 都只提供布局，不含内容结构：不预设章节、不带固定字段，写几段、分几节、要不要旁注都由自己决定。

样式不写在文章里，由 `_config.butterfly.yml` 的 `inject.head` 全局注入（`/css/shenlun.css`、`/css/chengyu.css` 各一行）。浅色变量定义在 `.rb` / `.cx`，深色变量定义在 `[data-theme='dark'] .rb` / `[data-theme='dark'] .cx`，两套只差颜色值、共用尺寸，主题切深浅色时自动换色，不用准备两份内容。要改版式或配色，改对应那一个文件，该类文章一起生效。

```bash
hexo new shenlun "标题"   # 双栏对照卡片
hexo new chengyu "标题"   # 成语词条卡片
```

也可直接复制 scaffold 到 `source/_posts/年/月/日/`，生成后把文件名改成拼音 slug。两个文件顶部注释列出了全部可用类名和硬规则，共同的一条是：**二级、三级标题必须手写 `id`**，纯 HTML 标题 Hexo 不会自动生成锚点，否则右侧目录点了没反应。

各自的额外约束：

- `shenlun`：角标 `.rb-badge` 只能放在 `.rb-sub` 里，放进 `h2` 会混进目录文字；全篇只有一个 `.rb-sheet`，通栏内容用 `.rb-sec` 让开右栏，不要提前闭合
- `chengyu`：词条字段统一用 `<b>标签：</b>` 开头，右栏靠这个节奏对齐；词条之间靠 `.cx-ent + .cx-ent` 自动加虚线，不要手写 `<hr>`

参考成品：

- [晨读｜知己、知位与知合](https://blog.lytree.top/post/2026-12-01-zhi-ji-zhi-wei-zhi-he.html) —— `shenlun`
- [逻辑成语｜21 条晨读原句与 32 个高频词条](https://blog.lytree.top/post/2026-12-01-luoji-chengyu-1130.html) —— `chengyu`

## 人民日报电子报抓取脚本

`scripts/fetch-rmrb.js` 为零第三方依赖的 Node.js（>= 18）脚本，按日期抓取《人民日报》电子报版面目录与文章正文（自动跳过“本版责编”条目），输出 Markdown 和 JSON 素材（默认写入 `output/rmrb/<日期>/`，已加入 `.gitignore`，不会进入 Hexo 文章目录）。

```bash
# 抓取指定日期第 05 版全部正文
npm run fetch:rmrb -- 2026-12-03 --pages 05

# 不指定日期默认抓最新一期；只看目录不抓正文
npm run fetch:rmrb -- --list --keyword 人民时评

# 旧版路径（2024-12-01 之前）同样支持，可同时下载版面 PDF
npm run fetch:rmrb -- 2024-11-30 -p 05,09 --pdf
```

常用参数：`--pages 05,09`（版面筛选）、`--keyword <词>`（标题过滤）、`--list`（只列目录）、`-o <目录>`（修改输出目录）、`-c <并发数>`（默认 3）、`--pdf`（下载版面 PDF）。完整说明运行 `npm run fetch:rmrb -- --help`。

> 原文版权归人民日报社所有，仅限个人阅读与学习研究使用，请勿直接全文转载发布或用于商业用途。

## 功能特性

- 首页、标签、分类、归档、关于五个导航入口

- KaTeX 数学公式

- 代码块复制、折叠、全屏与语言标签

- 暗色模式、Pjax 局部刷新

- 文章版权、目录、分享等主题能力

## License

本项目采用 `MIT` 协议，详见 [LICENSE](./LICENSE)。
