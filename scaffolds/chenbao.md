---
title: {{ title }}
date: {{ date }}
updated:
layout: post
tags: ["申论", "人民日报晨读", "【核心话题】", "素材积累"]
categories: "申论"
---
<!--
==================================================================
申论晨读 · 双栏对照版式模板（scaffolds/chenbao.md）
==================================================================
用途
  把《人民日报》原文与配套解读并排呈现：正文在左，红色解读贴右，
  中间一条竖虚线贯通全篇。适用于晨读拆解、原文批注类长文。

生成方式
  1) hexo new chenbao "晨读｜文章标题"        ← 推荐，front-matter 自动填充
  2) 或直接复制本文件到 source/_posts/年/月/日/拼音slug.md
  文件路径约定：source/_posts/:year/:month/:day/:slug.md

填写规则（务必遵守，否则版式会坏）
  · 【】包裹的是待填内容，全部替换掉，不要留下方括号。
  · 原文段落一字不改，除下列两处技术处理：
      - 全角标点无需处理；英文 > < 必须写成 &gt; &lt;
      - 段首序号用 ① ② ③…，放在 <span class="rb-num"> 里
  · 每一组 .rb-pair = 左栏一段原文 + 右栏一段解读，两者一一对应，
    不要出现有原文无解读、或有解读无原文的情况。
  · h2/h3 必须手写 id（纯 HTML 标题 Hexo 不会自动生成锚点），
    id 直接用标题文字，目录卡片才能跳转。
  · 字数角标 .rb-badge 只能放在 .rb-sub 里，不能放进 h2，
    否则会混进右侧目录的标题文字。
  · 全篇只有一个 .rb-sheet，拆解报告 / 金句 / 范文 / 积累都写在它内部，
    靠 .rb-sec 的 padding-right 让开右栏虚线，不要自行闭合 rb-sheet。
  · 不要加报头仿制（人民日报字标）、不要加自拟副标题、
    不要写自己的总结段落 —— 内容全部来自原文材料。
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
<p class="rb-src">《人民日报》【YYYY】年【M】月【D】日 · 第【版】版 · 【作者】</p>
<div class="rb-sheet"><!-- 全篇唯一，直到页面最底部才闭合 -->

<!-- ── 原文段 + 解读：每段一组，复制整块向下追加，序号依次 ①②③…… ── -->
<div class="rb-pair">
<p class="rb-p"><span class="rb-num">①</span>【原文第 1 段全文，一字不改】</p>
<div class="rb-note">
<p class="rb-nh">解读：第 1 段：【本段作用，如 引出担忧 / 总起亮明观点 / 论证① / 结尾总结升华】</p>
<p><b>观点：</b>【本段核心判断】</p>
<p><b>作用：</b>【在全文结构中承担什么】</p>
</div>
</div>

<div class="rb-pair">
<p class="rb-p"><span class="rb-num">②</span>【原文第 2 段全文】</p>
<div class="rb-note">
<p class="rb-nh">解读：第 2 段：【本段作用】</p>
<p><b>内涵：</b>【关键词释义】</p>
<p><b>案例：</b>【若本段有事实论据，写清主体 + 做法 + 结果】</p>
<p><b>核心判断：</b>【作者观点】</p>
<p><b>作用：</b>【在全文结构中承担什么】</p>
</div>
</div>

<!-- ── 拆解报告：命题、考点、案例、关键词 ── -->
<h2 class="rb-h2" id="拆解报告">拆解报告</h2>
<div class="rb-sec">
<h3 class="rb-h3" id="一考试话题核心命题">一、考试话题（核心命题）</h3>
<p class="rb-li" style="padding-left:0;text-indent:0"><b>核心话题：</b>【话题 1；话题 2；话题 3。一句话概括材料主张】</p>
<h3 class="rb-h3" id="二政策考点">二、政策考点</h3>
<p class="rb-li">1. 【考点，动词开头的判断句】</p>
<p class="rb-li">2. <b>【分论点关键词】：</b>【展开说明】</p>
<p class="rb-li">3. 【考点】</p>
<h3 class="rb-h3" id="三案例">三、案例</h3>
<p class="rb-li">1. <b>【分论点】：</b>【主体 + 做法 + 结果】</p>
<p class="rb-li">2. <b>【分论点】：</b>【主体 + 做法 + 结果】</p>
<h3 class="rb-h3" id="四必背措施关键词">四、必背措施关键词</h3>
<p class="rb-li">1. <b>【关键词（小括号释义）】</b>：关键词 1；关键词 2；关键词 3。</p>
<p class="rb-li">2. <b>【关键词（小括号释义）】</b>：关键词 1；关键词 2。</p>
</div>

<!-- ── 金句积累：按题型分三类，每类后跟一行蓝色「适用」 ── -->
<h2 class="rb-h2" id="金句积累">金句积累</h2>
<div class="rb-sec">
<h3 class="rb-h3" id="第一类辩证思维类">第一类，辩证思维类</h3>
<p class="rb-q">“【直接引原文金句，保留引号】”</p>
<p class="rb-q">“【金句】”</p>
<p class="rb-use"><b>适用：</b>【题型 A、题型 B 类题目。】</p>
<h3 class="rb-h3" id="第二类价值分析类">第二类，价值分析类</h3>
<p class="rb-q">“【金句】”</p>
<p class="rb-use"><b>适用：</b>【题型。】</p>
<h3 class="rb-h3" id="第三类对策落地类">第三类，对策落地类</h3>
<p class="rb-q">“【金句】”</p>
<p class="rb-use"><b>适用：</b>【题型。】</p>
</div>

<!-- ── 仿写范文：同样走双栏，左正文右批注；字数角标放 rb-sub 里 ── -->
<h2 class="rb-h2" id="仿写范文">仿写范文</h2>
<div class="rb-sec">
<p class="rb-sub">标题：【范文标题】<span class="rb-badge">【字数】 字</span></p>
</div>
<div class="rb-pair">
<p class="rb-p">【开头段：警示引入 → 政策援引 → 意义阐释 → 亮出总论点】</p>
<div class="rb-note">
<p class="rb-nh">批注：开头</p>
<p><b>观点警示引入：</b>【…】</p>
<p><b>政策援引：</b>【…】</p>
<p><b>意义阐释：</b>【…】</p>
<p><b>总论点升华：</b>【…】</p>
</div>
</div>
<div class="rb-pair">
<p class="rb-p"><b>【分论点句，对偶结构】</b>【名言立论 + 道理 + 案例 + 对策 + 回扣】</p>
<div class="rb-note">
<p class="rb-nh">批注：分论点 1</p>
<p><b>亮明分论点：</b>【…】</p>
<p><b>名言立论：</b>【…】</p>
<p><b>案例佐证：</b>【…】</p>
<p><b>提出对策：</b>【…】</p>
</div>
</div>
<div class="rb-pair">
<p class="rb-p">【结尾段：回扣主题 + 辩证反思 + 展望升华】</p>
<div class="rb-note">
<p class="rb-nh">批注：结尾升华段</p>
<p><b>回扣主题：</b>【…】</p>
<p><b>总结路径：</b>【…】</p>
<p><b>展望升华：</b>【…】</p>
</div>
</div>

<!-- ── 每日积累：金句清单 + 三套公式 + 开头结尾模板 ── -->
<h2 class="rb-h2" id="每日积累">每日积累</h2>
<div class="rb-sec">
<h3 class="rb-h3" id="金句清单">【金句积累】</h3>
<p class="rb-li">1. 【名句原文】</p>
<p class="rb-li">2. 【名句原文】</p>
<h3 class="rb-h3" id="万能标题公式">【万能标题公式】</h3>
<p class="rb-li">公式一：【…】</p>
<p class="rb-li">公式二：【…】</p>
<h3 class="rb-h3" id="万能分论点公式">【万能分论点公式】</h3>
<p class="rb-li">公式一：【…】</p>
<p class="rb-li">公式二：【…】</p>
<h3 class="rb-h3" id="万能开头模板">【万能开头模板】</h3>
<p class="rb-q">【背景 + 问题 + 政策 + 总论点，150 字左右，xx 处留空替换话题】</p>
<h3 class="rb-h3" id="万能结尾模板">【万能结尾模板】</h3>
<p class="rb-q">【回扣 + 辩证 + 展望，130 字左右】</p>
</div>

</div><!-- /rb-sheet -->
</div><!-- /rb -->
