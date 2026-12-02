# blog

杨 ◦ 柳 · 日常随笔站点 —— 基于 **Hexo 8 + Butterfly 5**，记录平淡生活里的微光。

源码：[github.com/lytree/blog](https://github.com/lytree/blog) · 站点：[blog.lytree.top](https://blog.lytree.top/)

## 写作约定

- 文章位于 `source/_posts/`，按 `年/月/` 分目录存放，命名规则为 `/:year/:month/:title.md`。

- 开启 `post_asset_folder`，每篇文章可拥有同名资源目录，图片随文章一起管理。

- 站点信息、永久链接、部署方式在 `_config.yml` 中配置；主题外观、导航、代码块等在 `_config.butterfly.yml` 中配置。

- 独立页面放在 `source/` 下，例如 `source/about/index.md`、`source/music/index.md`。

## 双栏对照版式模板

`scaffolds/chenbao.md` 只提供布局，不含内容结构：纸面卡片，左边正文、右边旁注，中间一条竖虚线贯通全篇。模板不预设章节、不带解读字段，写几段、分几节、要不要旁注都由自己决定。

样式不写在文章里，全部来自 `source/css/shenlun-card.css`，由 `_config.butterfly.yml` 的 `inject.head` 全局注入。浅色变量定义在 `.rb`，深色变量定义在 `[data-theme='dark'] .rb`，两套只差颜色值、共用尺寸，主题切深浅色时自动换色，不用准备两份内容。要改版式或配色，改这一个文件即可，所有用到 `.rb-*` 的文章一起生效。

```bash
hexo new chenbao "标题"   # 生成后把文件名改成拼音 slug
```

也可直接复制该文件到 `source/_posts/年/月/日/`。顶部注释列出了全部可用类名（`.rb-pair` 双栏、`.rb-note` 旁注、`.rb-sec` 通栏、`.rb-h2`/`.rb-h3` 标题、`.rb-li` 列表、`.rb-q` 引文等）和三条硬规则：

- 二级、三级标题必须手写 `id`，纯 HTML 标题 Hexo 不会自动生成锚点，否则目录点了没反应
- 角标 `.rb-badge` 只能放在 `.rb-sub` 里，放进 `h2` 会混进目录文字
- 全篇只有一个 `.rb-sheet`，通栏内容用 `.rb-sec` 让开右栏，不要提前闭合

参考成品：[晨读｜知己、知位与知合](https://blog.lytree.top/post/2026-12-01-zhi-ji-zhi-wei-zhi-he.html)。

## 功能特性

- 首页、标签、分类、归档、关于五个导航入口

- KaTeX 数学公式

- 代码块复制、折叠、全屏与语言标签

- 暗色模式、Pjax 局部刷新

- 文章版权、目录、分享等主题能力

## License

本项目采用 `MIT` 协议，详见 [LICENSE](./LICENSE)。
