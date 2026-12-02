---
title: {{ title }}
date: {{ date }}
updated:
layout: post
tags: ["申论"]
categories: "申论"
---
<!--
==================================================================
成语词条版式模板（scaffolds/chengyu.md）—— 只提供布局
==================================================================
本模板不含内容结构：不预设收几条、每条几个字段、要不要分节。
写什么、分几节、词条字段留哪些，全部由你决定。

样式不在文章里
  全部来自 source/css/chengyu.css，由 _config.butterfly.yml 的
  inject.head 全局注入，所以模板里一行 CSS 都不写。
    .cx                       浅色变量（主色、浅底、细线、两级灰）
    [data-theme='dark'] .cx   深色变量，只覆盖颜色，不动尺寸
  主题切换深浅色时 html 的 data-theme 会变，颜色跟着换，
  原句、词条、虚线、编号全部自动适配，不用准备两份内容。
  要改版式或配色，改那一个文件，所有用本模板的文章一起生效。

站点另有一套 shenlun 模板（scaffolds/shenlun.md，纸面卡片，类名 .rb-*），
  对应 source/css/shenlun.css。两套互不干扰，一篇只用其中一套。

生成方式
  hexo new chengyu "标题"        ← 生成后把文件名改成拼音 slug
  或复制本文件到 source/_posts/年/月/日/拼音slug.md

骨架
  <div class="cx">              卡片根，全篇唯一，文末闭合
    <div class="cx-head">       头部，三项都可省
      .cx-kicker                顶部小标签，如「申论 · 词语专项」
      .cx-title                 主标题，比文章 title 更短更抓人
      .cx-meta                  日期与统计，分隔用 <i>|</i>
    <div class="cx-body">       正文容器，没有自身样式，用来收口
      <div class="cx-pair">     一组对照 = 左原句 + 右词条，可无限追加
        .cx-p                   左栏原句，16px，序号用 .cx-num
        .cx-note                右栏词条区，带左侧细竖线
          .cx-ent               单个词条，相邻两个之间自动加虚线
            .cx-term            词条名，如「（1）因地制宜」
            释义 / 侧重 / 文中    用 <p><b>标签：</b>内容</p>
            .cx-diff            易混辨析，灰字，跟在词条末尾
      .cx-h2                    小节标题，左侧蓝色竖条
      .cx-sec                   通栏区块，h2 下面的内容一律套它
        .cx-h3                  小节内小标题
        .cx-li                  编号条目，悬挂缩进，适合「1. 2. 3.」
        .cx-q                   整段文字 / 默写自查
        .cx-use                 强调色用法行，如「适用：……」
  .cx-tip                       浅蓝底提示块，放全文末尾的说明

可用类名（按需取用，不必全用）
  .cx-pair   两栏对照，左栏自适应、右栏 clamp(180px, 24%, 232px)
  .cx-num    段首序号 ①②③，浅蓝底圆角小方块
  .cx-note   旁注容器，12.5px；手机上自动落到原句下方、变浅蓝批注块
  .cx-ent    单个词条；同组词条之间靠 `.cx-ent + .cx-ent` 自动分隔
  .cx-diff   辨析行，12px 浅灰，不抢正文
  .cx-h2     小节标题，18px 加粗 + 左侧 3px 竖条
  .cx-sec    通栏容器，h2 与列表成对出现时用
  .cx-li     悬挂缩进条目；.cx-q 是整段不加缩进
  .cx-use    强调色说明行
  .cx-tip    提示块，浅蓝底圆角

三条硬规则（不遵守版式会坏）
  1. h2 / h3 必须手写 id，纯 HTML 标题 Hexo 不生成锚点，否则右侧目录点了没反应
  2. 词条字段统一用 <b>标签：</b> 开头，右栏靠这个节奏对齐；不要手写 <hr> 分隔词条
  3. .cx 全篇只开一次，文末闭合；.cx-pair 与 .cx-sec 交替出现时保持在同一层

内容处理
  正文里出现 > < 要写成 &gt; &lt;（如 1+1&gt;2），否则被当成标签。
  网址里的 & 写成 &amp;。
==================================================================
-->
<div class="cx">
<div class="cx-head">
<div class="cx-kicker">【申论 · 词语专项 / 晨读词条，可删】</div>
<div class="cx-title">【主标题，一行，比如「从 21 条晨读里认 32 个词」】</div>
<div class="cx-meta">【日期】<i>|</i>【统计，比如 21 条原句 · 32 个词条 · 16 组辨析】</div>
</div>
<div class="cx-body">

<!-- 一组对照：左原句 + 右词条。要几组复制几组，序号依次 ①②③ -->
<div class="cx-pair">
<p class="cx-p"><span class="cx-num">①</span>【原句，直接替换成你的材料。左栏宽度自适应，写多长都会撑开。】</p>
<div class="cx-note">
<div class="cx-ent">
<p class="cx-term">（1）【词条】</p>
<p><b>释义：</b>【字面意思，一句说完】</p>
<p><b>侧重：</b>【这个说法强调什么，与近义词差在哪】</p>
<p><b>文中：</b>【在原句里具体指什么】</p>
<p class="cx-diff"><b>辨析：</b>【易混词各侧重什么；没有就整行删掉】</p>
</div>
<!-- 同一组有第二个词条时继续写 .cx-ent，中间会自动出现虚线 -->
<div class="cx-ent">
<p class="cx-term">（2）【词条】</p>
<p><b>释义：</b>【……】</p>
<p><b>文中：</b>【……】</p>
</div>
</div>
</div>

<!-- 不需要对照的内容，用 .cx-h2 + .cx-sec 通栏，可反复交替 -->
<h2 class="cx-h2" id="词语地图">【小节标题一】</h2>
<div class="cx-sec">
<h3 class="cx-h3" id="分组一">【分组小标题】</h3>
<p class="cx-li">1. 【条目，自动悬挂缩进。】</p>
<p class="cx-li">2. <b>【加粗引导词】：</b>【条目说明。】</p>
<p class="cx-q">【整段文字，也可以直接放默写自查的题干。】</p>
<p class="cx-use"><b>适用：</b>【需要单独一行、用强调色显示的用法说明。】</p>
</div>

<h2 class="cx-h2" id="小节标题二">【小节标题二】</h2>
<div class="cx-sec">
<p class="cx-li">1. 【词条——辨析一句。】</p>
<p class="cx-li">2. 【词条——辨析一句。】</p>
</div>

<p class="cx-tip"><b>说明：</b>【全文末尾的一句话说明；不需要就删掉。】</p>

</div><!-- /cx-body -->
</div><!-- /cx -->
