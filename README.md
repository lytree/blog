# blog

杨 ◦ 柳 · 日常随笔站点 —— 基于 **Hexo 8 + Butterfly 5**，记录平淡生活里的微光。

源码：[github.com/lytree/blog](https://github.com/lytree/blog) · 站点：[blog.lytree.top](https://blog.lytree.top/)

## 写作约定

- 文章位于 `source/_posts/`，按 `年/月/` 分目录存放，命名规则为 `/:year/:month/:title.md`。

- 开启 `post_asset_folder`，每篇文章可拥有同名资源目录，图片随文章一起管理。

- 站点信息、永久链接、部署方式在 `_config.yml` 中配置；主题外观、导航、代码块等在 `_config.butterfly.yml` 中配置。

- 独立页面放在 `source/` 下，例如 `source/about/index.md`、`source/music/index.md`。

## 申论晨读双栏模板

`scaffolds/chenbao.md` 是《人民日报》晨读拆解类的版式模板：白纸底板，正文在左、红色解读贴右，一条竖虚线贯通全篇，后接拆解报告、金句积累、仿写范文、每日积累四段。

```bash
hexo new chenbao "晨读｜文章标题"   # 生成后把文件名改成拼音 slug
```

也可直接复制该文件到 `source/_posts/年/月/日/`。模板顶部注释写明了填写规则，其中三条最容易踩：

- 二级、三级标题必须手写 `id`，纯 HTML 标题 Hexo 不会自动生成锚点，否则目录点了没反应
- 字数角标只能放在 `.rb-sub` 里，放进 `h2` 会混进目录文字
- 全篇只有一个 `.rb-sheet`，靠 `.rb-sec` 的 `padding-right` 让开右栏，不要提前闭合

参考成品：[晨读｜知己、知位与知合](https://blog.lytree.top/post/2026-12-01-zhi-ji-zhi-wei-zhi-he.html)。

## 功能特性

- 首页、标签、分类、归档、关于五个导航入口

- KaTeX 数学公式

- 代码块复制、折叠、全屏与语言标签

- 暗色模式、Pjax 局部刷新

- 文章版权、目录、分享等主题能力

## License

本项目采用 `MIT` 协议，详见 [LICENSE](./LICENSE)。
