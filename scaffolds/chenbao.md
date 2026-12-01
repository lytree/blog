---
title: {{ title }}
date: {{ date }}
updated:
layout: post
tags: []
categories:
---
<!--
==================================================================
双栏对照版式模板（scaffolds/chenbao.md）—— 只提供布局
==================================================================
本模板不含任何内容结构：不预设章节、不带解读字段、不规定写几段。
写什么、分几节、要不要旁注，全部由你决定。它只负责一件事：
左边正文、右边旁注，中间一条竖虚线，外面一张白纸。

生成方式
  hexo new chenbao "标题"        ← 生成后把文件名改成拼音 slug
  或复制本文件到 source/_posts/年/月/日/拼音slug.md

骨架
  <div class="rb">              白纸底板（宽高自适应，深色主题下也是白纸）
    <p class="rb-src">          顶部来源小字，一行，可删
    <div class="rb-sheet">      全篇唯一，直到页面最底部才闭合，虚线靠它画
      <div class="rb-pair">     一组对照 = 左正文 + 右旁注，可无限追加
    </div>
  </div>

可用类名（按需取用，不必全用）
  .rb-pair   双栏对照的一行，左栏自适应、右栏固定 192px，顶部对齐
  .rb-p      左栏正文，16.5px / 2.02 行高 / 两端对齐
  .rb-num    段首序号 ① ② ③，放在 .rb-p 内
  .rb-note   右栏旁注容器，12.5px 红色
  .rb-nh     旁注里的小标题，加粗
  .rb-sec    通栏区块，自带 padding-right 让开右栏虚线（无旁注的内容一律套它）
  .rb-h2     居中小节标题（h2）
  .rb-h3     小节内小标题（h3）
  .rb-li     列表条目，悬挂缩进，适合「1. 2. 3.」
  .rb-q      整段引文 / 独立成段的文字
  .rb-use    蓝色「适用：」说明行
  .rb-sub    加粗小标题
  .rb-badge  小角标（如字数），只能放 .rb-sub 里

三条硬规则（不遵守版式会坏）
  1. h2 / h3 必须手写 id，纯 HTML 标题 Hexo 不生成锚点，否则右侧目录点了没反应
  2. 角标 .rb-badge 不要放进 h2，会混进目录的标题文字
  3. .rb-sheet 全篇只开一次，通栏内容用 .rb-sec 让位，不要提前闭合

内容处理
  正文里出现 > < 要写成 &gt; &lt;（如 1+1&gt;2），否则被当成标签。
  网址里的 & 写成 &amp;。
==================================================================
-->
<style>
.rb{--ink:#1b1b1b;--red:#a8271f;--blue:#1a4fd6;--rule:#cfcfcf;max-width:100%;color:var(--ink);background:#fff;border:1px solid rgba(0,0,0,.07);border-radius:4px;padding:34px 40px 40px;box-shadow:0 2px 22px rgba(0,0,0,.16);font-family:"PingFang SC","Microsoft YaHei","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif;font-feature-settings:"palt"}
.rb,.rb *{box-sizing:border-box}
.rb-src{font-size:12.5px;color:#8f8f8f;letter-spacing:.4px;margin:0 0 20px;padding-bottom:9px;border-bottom:1px solid #ededed}
.rb-sheet{position:relative}
.rb-sheet::after{content:"";position:absolute;top:2px;bottom:2px;right:203px;border-left:1px dashed #b8b8b8}
.rb-pair{display:grid;grid-template-columns:minmax(0,1fr) 192px;column-gap:22px;align-items:start;margin:0 0 20px}
.rb-p{font-size:16.5px;line-height:2.02;text-align:justify;margin:0;letter-spacing:.15px}
.rb-num{font-weight:600;margin-right:1px}
.rb-note{font-size:12.5px;line-height:1.78;color:var(--red);text-align:justify}
.rb-note p{margin:0 0 1px;padding:0}
.rb-note b{font-weight:700}
.rb-nh{font-weight:700;margin-bottom:3px!important}
.rb-sec{padding-right:214px;margin:0 0 24px}
.rb h2.rb-h2{font-size:21px;font-weight:700;text-align:center;letter-spacing:1.5px;margin:36px 0 18px;padding:0;color:#111;border:0;background:none}
.rb h2.rb-h2::before,.rb h2.rb-h2::after{display:none!important;content:none!important}
.rb h3.rb-h3{font-size:16.5px;font-weight:700;margin:22px 0 10px;padding:0;color:#111;border:0}
.rb h3.rb-h3::before,.rb h3.rb-h3::after{display:none!important;content:none!important}
.rb-li{font-size:16px;line-height:1.98;text-align:justify;margin:0 0 10px;padding-left:1.55em;text-indent:-1.55em}
.rb-q{font-size:16px;line-height:1.98;text-align:justify;margin:0 0 9px}
.rb-use{font-size:15.5px;line-height:1.9;color:var(--blue);margin:8px 0 20px}
.rb-sub{font-size:16.5px;font-weight:700;margin:0 0 12px}
.rb-badge{display:inline-block;font-size:11px;letter-spacing:1px;color:#8a6d3b;background:#fdf6e6;border:1px solid #f0e2c4;border-radius:3px;padding:1px 7px;margin-left:8px;vertical-align:2px;font-weight:400}
@media(max-width:768px){.rb-sheet::after{display:none}.rb-pair{grid-template-columns:1fr;row-gap:10px;margin-bottom:24px}.rb-note{border-left:2px solid #e6b8b4;padding-left:11px}.rb-sec{padding-right:0!important}.rb{padding:24px 18px 28px}.rb-p{font-size:16px;line-height:1.95}}
</style>
<div class="rb">
<p class="rb-src">【来源：媒体 / 日期 / 版次 / 作者】</p>
<div class="rb-sheet"><!-- 全篇唯一，页面最底部才闭合 -->

<!-- 一组对照：左正文 + 右旁注。要几组复制几组，序号依次 ①②③ -->
<div class="rb-pair">
<p class="rb-p"><span class="rb-num">①</span>【正文第 1 段，直接替换成你的内容。左栏宽度自适应，写多长都会撑开，不会被右栏挤断。】</p>
<div class="rb-note">
<p class="rb-nh">【旁注标题，可省略】</p>
<p><b>【标签】：</b>【旁注内容。右栏固定宽度，尽量短句，一条一句。】</p>
<p><b>【标签】：</b>【旁注内容。】</p>
</div>
</div>

<div class="rb-pair">
<p class="rb-p"><span class="rb-num">②</span>【正文第 2 段。旁注顶部与这一段的第一行对齐，所以两栏不会错位。】</p>
<div class="rb-note">
<p class="rb-nh">【旁注标题】</p>
<p><b>【标签】：</b>【旁注内容。】</p>
</div>
</div>

<!-- 不需要旁注的内容，套 .rb-sec 通栏，它会自动让开右边那条虚线 -->
<h2 class="rb-h2" id="小节标题一">【小节标题一】</h2>
<div class="rb-sec">
<h3 class="rb-h3" id="小标题">【小标题】</h3>
<p class="rb-li">1. 【列表条目，自动悬挂缩进。】</p>
<p class="rb-li">2. <b>【加粗引导词】：</b>【条目说明。】</p>
<p class="rb-q">“【独立成段的一段文字，也可以用引号包住直接引语。】”</p>
<p class="rb-use"><b>【引导词】：</b>【需要单独一行、蓝色显示的说明，比如适用范围。】</p>
<p class="rb-sub">【加粗小标题】<span class="rb-badge">【角标】</span></p>
</div>

<h2 class="rb-h2" id="小节标题二">【小节标题二】</h2>
<div class="rb-sec">
<p class="rb-p">【通栏正文段落。要恢复双栏对照，回到上面的 .rb-pair 写法即可，两种形态可以交替出现。】</p>
</div>

</div><!-- /rb-sheet -->
</div><!-- /rb -->
