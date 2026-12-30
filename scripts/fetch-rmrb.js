'use strict';

/**
 * 《人民日报》电子报抓取脚本（零第三方依赖，Node.js >= 18）
 *
 * 规则参考：
 * - RSSHub people/paper 路由：https://github.com/DIYgod/RSSHub/blob/master/lib/routes/people/paper.ts
 * - 电子报公开页面：
 *   2024-12-01 起新版 /rmrb/pc/layout/YYYYMM/DD/node_XX.html
 *   此前旧版 /rmrb/html/YYYY-MM/DD/nbs.D110000renmrb_XX.htm
 *
 * 说明：抓取内容版权归人民日报社所有，仅限个人阅读、学习研究使用，请勿用于商业用途。
 */

const fs = require('node:fs');
const path = require('node:path');

const PC_ROOT = 'https://paper.people.com.cn/rmrb/pc/';
const LATEST_INDEX_URL = `${PC_ROOT}layout/index.html`;
const PC_START_DATE = '2024-12-01';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const HELP = `用法：
  node scripts/fetch-rmrb.js [日期|latest] [选项]

参数：
  日期                  YYYY-MM-DD、YYYY/MM/DD 或 YYYYMMDD；省略或填 latest 时抓取最新一期

选项：
  -p, --pages <列表>    只抓指定版面，如 05 或 05,09（默认全部版面）
  -k, --keyword <词>    按标题关键词过滤文章
  -l, --list            只列出目录与文章标题，不抓正文、不写文件
  -o, --out <目录>      输出根目录（默认 blog/output/rmrb）
  -c, --concurrency <n> 并发请求数（默认 3）
      --delay <ms>      每次请求间隔（默认 150 毫秒）
      --timeout <ms>    单次请求超时（默认 15000 毫秒）
      --pdf             同时下载所选版面的版面 PDF
  -h, --help            显示帮助

示例：
  npm run fetch:rmrb -- 2026-12-03 --pages 05
  npm run fetch:rmrb -- --list --keyword 人民时评
  npm run fetch:rmrb -- 2024-11-30 -p 05,09 --pdf
`;

function parseArgs(argv) {
  const opts = {
    pages: null,
    keyword: '',
    list: false,
    out: path.resolve(__dirname, '../output/rmrb'),
    concurrency: 3,
    delay: 150,
    timeout: 15000,
    pdf: false,
    help: false,
    date: '',
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`选项 ${arg} 缺少参数值`);
      return argv[++i];
    };
    switch (arg) {
      case '-p':
      case '--pages':
        opts.pages = next();
        break;
      case '-k':
      case '--keyword':
        opts.keyword = next().trim();
        break;
      case '-l':
      case '--list':
        opts.list = true;
        break;
      case '-o':
      case '--out':
        opts.out = path.resolve(next());
        break;
      case '-c':
      case '--concurrency': {
        const n = Number(next());
        if (!Number.isInteger(n) || n < 1 || n > 10) throw new Error('并发数须为 1～10 的整数');
        opts.concurrency = n;
        break;
      }
      case '--delay': {
        const n = Number(next());
        if (!Number.isInteger(n) || n < 0) throw new Error('--delay 须为非负整数');
        opts.delay = n;
        break;
      }
      case '--timeout': {
        const n = Number(next());
        if (!Number.isInteger(n) || n < 1000) throw new Error('--timeout 须不小于 1000 毫秒');
        opts.timeout = n;
        break;
      }
      case '--pdf':
        opts.pdf = true;
        break;
      case '-h':
      case '--help':
        opts.help = true;
        break;
      default:
        if (arg.startsWith('-')) throw new Error(`未知选项：${arg}`);
        if (opts.date) throw new Error(`多余的位置参数：${arg}`);
        opts.date = arg;
    }
  }
  return opts;
}

const sleep = (ms) => (ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve());

function normalizeDate(input) {
  const digits = input.replace(/[/-]/g, '');
  if (!/^\d{8}$/.test(digits)) throw new Error(`日期格式无效：${input}（应为 YYYY-MM-DD）`);
  const y = Number(digits.slice(0, 4));
  const m = Number(digits.slice(4, 6));
  const d = Number(digits.slice(6, 8));
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    throw new Error(`不存在的日期：${input}`);
  }
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function buildLayoutUrl(date, mode) {
  const usePc = mode ? mode === 'pc' : date >= PC_START_DATE;
  if (usePc) return `${PC_ROOT}layout/${date.slice(0, 7).replace('-', '')}/${date.slice(8, 10)}/node_01.html`;
  return `https://paper.people.com.cn/rmrb/html/${date.slice(0, 7)}/${date.slice(8, 10)}/nbs.D110000renmrb_01.htm`;
}

async function fetchResource(url, { timeout, delay = 150, retries = 2, binary = false } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8',
          'Accept-Language': 'zh-CN,zh;q=0.9',
        },
        signal: AbortSignal.timeout(timeout),
        redirect: 'follow',
      });
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status} ${res.statusText}`);
        err.status = res.status;
        throw err;
      }
      const data = binary ? Buffer.from(await res.arrayBuffer()) : await res.text();
      await sleep(delay);
      return { data, url: res.url };
    } catch (err) {
      lastError = err;
      if (err.status === 404 || err.status === 403) throw err;
      if (attempt < retries) await sleep(500 * (attempt + 1));
    }
  }
  throw lastError;
}

const NAMED_ENTITIES = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  middot: '·',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  ldquo: '“',
  rdquo: '”',
  lsquo: '‘',
  rsquo: '’',
};

function decodeEntities(text) {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity[0] === '#') {
      const hex = entity[1].toLowerCase() === 'x';
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, entity)
      ? NAMED_ENTITIES[entity]
      : match;
  });
}

function stripInline(html) {
  const text = String(html || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(text).replace(/\s+/g, ' ').trim();
}

function getAttr(attrs, name) {
  const re = new RegExp(
    '\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'=<>`]+))',
    'i',
  );
  const m = re.exec(attrs);
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : '';
}

function extractTagBlock(html, tagName, openIndex) {
  const re = new RegExp(`</?${tagName}\\b[^>]*>`, 'gi');
  re.lastIndex = openIndex;
  let depth = 0;
  let match;
  while ((match = re.exec(html)) !== null) {
    if (match[0].startsWith('</')) {
      depth--;
      if (depth === 0) return html.slice(openIndex, re.lastIndex);
    } else if (!match[0].endsWith('/>')) {
      depth++;
    }
  }
  return html.slice(openIndex);
}

function matchAnchors(html) {
  const result = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    result.push({ attrs: m[1], href: getAttr(m[1], 'href').trim(), text: stripInline(m[2]) });
  }
  return result;
}

function pageNumberFromUrl(pathname) {
  let m = /\/node_(\d+)\.html$/.exec(pathname);
  if (m) return m[1].padStart(2, '0');
  m = /\/nbs\.[^/]*_(\d+)\.htm$/i.exec(pathname);
  return m ? m[1].padStart(2, '0') : null;
}

function parseLayoutPage(html, pageUrl) {
  const pagesByUrl = new Map();
  for (const link of matchAnchors(html)) {
    if (!link.href || link.href.startsWith('javascript:')) continue;
    const resolved = new URL(link.href, pageUrl);
    const page = pageNumberFromUrl(resolved.pathname);
    if (!page) continue;
    const labelName = link.text
      .replace(/^第?\s*\d{1,2}\s*版\s*[：:]?\s*/, '')
      .trim();
    const title = labelName ? `${page}版：${labelName}` : `${page}版`;
    if (!pagesByUrl.has(resolved.href)) {
      pagesByUrl.set(resolved.href, { page, title, url: resolved.href, pdfUrl: '' });
    }
  }
  const pages = [...pagesByUrl.values()].sort((a, b) => Number(a.page) - Number(b.page));

  let articleLinks = [];
  const ulMatch = /<ul\b[^>]*class\s*=\s*(?:"[^"]*news-list[^"]*"|'[^']*news-list[^']*'|[^\s>]*news-list[^\s>]*)[^>]*>/i.exec(html);
  if (ulMatch) {
    const ulHtml = extractTagBlock(html, 'ul', ulMatch.index);
    articleLinks = matchAnchors(ulHtml)
      .filter((link) => link.href)
      .map((link) => ({
        title: link.text,
        url: new URL(link.href, pageUrl).href,
      }))
      .filter((item) => /\/content_\d+\.html$/.test(item.url) || /\/nw\.[^/]+\.htm$/i.test(item.url));
  }

  const pdfLink = matchAnchors(html).find(
    (link) => link.href.toLowerCase().endsWith('.pdf') || /^PDF下载/.test(link.text),
  );

  const currentUrl = pageUrl.split('#')[0];
  const currentPage =
    pages.find((p) => p.url === currentUrl) ||
    pages.find((p) => pageNumberFromUrl(new URL(p.url).pathname) === pageNumberFromUrl(new URL(pageUrl).pathname)) ||
    null;

  const pageMatch = /\/(\d{4})(\d{2})\/(\d{2})\//.exec(new URL(pageUrl).pathname) ||
    /\/(\d{4})-(\d{2})\/(\d{2})\//.exec(new URL(pageUrl).pathname);
  const editionDate = pageMatch ? `${pageMatch[1]}-${pageMatch[2]}-${pageMatch[3]}` : '';

  return {
    editionDate,
    pages,
    currentPage,
    pdfUrl: pdfLink ? new URL(pdfLink.href, pageUrl).href : '',
    articles: articleLinks,
  };
}

async function fetchEditionLayout(dateOrLatest, opts) {
  if (!dateOrLatest) {
    const { data, url } = await fetchResource(LATEST_INDEX_URL, opts);
    const first = parseLayoutPage(data, url);
    if (first.pages.length === 0) {
      throw new Error('未能从最新一期入口解析出版面列表');
    }
    // index.html 只给版面入口；再取 01 版页面获取当期版面导航与文章列表
    const firstPage = await fetchResource(first.pages[0].url, opts);
    const parsed = parseLayoutPage(firstPage.data, firstPage.url);
    if (!parsed.editionDate) throw new Error('未能解析最新一期出版日期');
    return { editionDate: parsed.editionDate, layoutHtml: firstPage.data, layoutUrl: firstPage.url };
  }

  const date = normalizeDate(dateOrLatest);
  const primaryMode = date >= PC_START_DATE ? 'pc' : 'legacy';
  const urls = [
    buildLayoutUrl(date, primaryMode),
    buildLayoutUrl(date, primaryMode === 'pc' ? 'legacy' : 'pc'),
  ];
  for (const url of urls) {
    try {
      const { data, url: finalUrl } = await fetchResource(url, opts);
      const parsed = parseLayoutPage(data, finalUrl);
      if (parsed.pages.length > 0) {
        return { editionDate: parsed.editionDate || date, layoutHtml: data, layoutUrl: finalUrl };
      }
    } catch (err) {
      if (err.status !== 404) throw err;
    }
  }
  throw new Error(`${date} 的《人民日报》电子报不存在或未收录（HTTP 404）`);
}

function parseArticleDetail(html, pageUrl, pageInfo, fallbackTitle, editionDate) {
  const h1 = stripInline((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]);
  const h2 = stripInline((html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i) || [])[1]);
  const h3 = stripInline((html.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i) || [])[1]);
  const meta = (tag) => stripInline((html.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'i')) || [])[1]);

  const title = h1 || meta('title') || fallbackTitle;
  const subtitle = h2 || meta('subtitle');
  const introtitle = h3 || meta('introtitle');

  const byline = (html.match(/<p\b[^>]*class\s*=\s*(?:"[^"]*\bsec\b[^"]*"|'[^']*\bsec\b[^']*')[^>]*>([\s\S]*?)<\/p>/i) || [])[1] || '';
  const authorPart = byline
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/<span\b[^>]*class\s*=\s*(?:"[^"]*\bdate\b[^"]*"|'[^']*\bdate\b[^']*')[^>]*>/i)[0];
  const author = stripInline(authorPart) || meta('author');
  const dateText = stripInline((html.match(/class\s*=\s*["']?newstime["']?[^>]*>([\s\S]*?)<\/span>/i) || [])[1]) ||
    (editionDate ? `${editionDate.slice(0, 4)}年${editionDate.slice(5, 7)}月${editionDate.slice(8, 10)}日` : '');

  const enpMatch = /<!--\s*enpcontent\s*-->([\s\S]*?)<!--\s*\/enpcontent\s*-->/.exec(html);
  let bodyHtml = enpMatch ? enpMatch[1] : '';
  if (!bodyHtml) {
    const ozoomMatch = /<div\b[^>]*\bid\s*=\s*(?:"ozoom"|'ozoom'|ozoom)[^>]*>/i.exec(html);
    if (ozoomMatch) bodyHtml = extractTagBlock(html, 'div', ozoomMatch.index);
  }
  bodyHtml = bodyHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  let paragraphs = [];
  const pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let pm;
  while ((pm = pRe.exec(bodyHtml)) !== null) {
    const text = stripInline(pm[1]);
    if (text) paragraphs.push(text);
  }
  if (paragraphs.length === 0 && bodyHtml) {
    paragraphs = bodyHtml
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(?:div|p|tr|h\d)>/gi, '\n')
      .split('\n')
      .map((line) => stripInline(line))
      .filter(Boolean);
  }

  return {
    page: pageInfo.page,
    pageTitle: pageInfo.title,
    title,
    introtitle,
    subtitle,
    author,
    dateText,
    url: pageUrl,
    paragraphs,
  };
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;
  async function run() {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await worker(items[index], index);
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => run());
  await Promise.all(workers);
  return results;
}

function buildMarkdown(meta, articles) {
  const lines = [
    `# 《人民日报》${meta.date} 电子版文章汇编`,
    '',
    `- 版次日期：${meta.date}`,
    `- 来源：[人民日报电子版](${meta.sourceUrl})`,
    `- 文章数量：${articles.length} 篇`,
    '- 版权说明：原文版权归人民日报社所有，仅供个人阅读、学习研究使用。',
    '',
  ];

  let currentPage = null;
  for (const article of articles) {
    if (article.page !== currentPage) {
      currentPage = article.page;
      lines.push(`## ${article.pageTitle}`, '');
    }
    lines.push(`### ${article.title}`, '');
    if (article.introtitle) lines.push(`引题：${article.introtitle}`, '');
    if (article.subtitle) lines.push(`副题：${article.subtitle}`, '');
    const info = [
      `第 ${article.page} 版`,
      article.author ? `作者：${article.author}` : '',
      `[原文](${article.url})`,
    ]
      .filter(Boolean)
      .join(' · ');
    lines.push(`> ${info}`, '');
    for (const p of article.paragraphs) lines.push(p, '');
  }
  return lines.join('\n');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(HELP);
    return;
  }

  const isLatest = !opts.date || opts.date.toLowerCase() === 'latest';
  const { editionDate, layoutHtml, layoutUrl } = await fetchEditionLayout(isLatest ? null : opts.date, opts);
  const layout = parseLayoutPage(layoutHtml, layoutUrl);
  const pages = layout.pages;

  let selectedPages = pages;
  if (opts.pages) {
    const wanted = new Set(
      opts.pages
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => {
          if (!/^\d{1,2}$/.test(s)) throw new Error(`版面编号无效：${s}（应为 01～20 形式的数字）`);
          return s.padStart(2, '0');
        }),
    );
    selectedPages = pages.filter((p) => wanted.has(p.page));
    if (selectedPages.length === 0) {
      throw new Error(`${editionDate} 不存在所选版面（${[...wanted].join(', ')}），当期共 ${pages.length} 个版面`);
    }
  }

  // 逐版读取文章列表，避免不同版面的文章遗漏
  const pageResults = await mapLimit(selectedPages, opts.concurrency, async (page) => {
    if (page.url === layoutUrl) {
      return { page, parsed: layout };
    }
    const res = await fetchResource(page.url, opts);
    return { page, parsed: parseLayoutPage(res.data, res.url) };
  });

  const seen = new Set();
  const stubs = [];
  for (const { page, parsed } of pageResults) {
    const enriched = parsed.articles.map((a) => ({ ...a, pageInfo: { ...page, pdfUrl: parsed.pdfUrl } }));
    const nonEditor = enriched.filter((a) => !/^本版责编[：:\s]/.test(a.title));
    const list = opts.keyword
      ? nonEditor.filter((a) => a.title.toLowerCase().includes(opts.keyword.toLowerCase()))
      : nonEditor;
    for (const item of list) {
      if (seen.has(item.url)) continue;
      seen.add(item.url);
      stubs.push(item);
    }
  }

  console.log(`《人民日报》${editionDate}：选中 ${selectedPages.length} 个版面，匹配 ${stubs.length} 篇文章`);

  if (opts.list) {
    for (const { page } of pageResults) {
      const items = stubs.filter((s) => s.pageInfo.url === page.url);
      if (items.length === 0) continue;
      console.log(`\n${page.title}（${page.url}）`);
      for (const item of items) console.log(`  - ${item.title}  ${item.url}`);
    }
    return;
  }

  if (stubs.length === 0) {
    throw new Error('没有符合条件的文章，未生成文件');
  }

  const outDir = path.join(opts.out, editionDate);
  fs.mkdirSync(outDir, { recursive: true });

  let completed = 0;
  const results = await mapLimit(stubs, opts.concurrency, async (stub) => {
    try {
      const { data } = await fetchResource(stub.url, opts);
      const detail = parseArticleDetail(data, stub.url, stub.pageInfo, stub.title, editionDate);
      if (!detail.title || detail.paragraphs.length === 0) {
        throw new Error('页面可访问但未解析到完整标题或正文');
      }
      completed++;
      console.log(`[${completed}/${stubs.length}] ${detail.title}`);
      return { ok: true, detail };
    } catch (err) {
      console.error(`抓取失败：${stub.title} (${stub.url}) - ${err.message}`);
      return { ok: false, error: err.message, stub };
    }
  });

  const articles = results.filter((r) => r.ok).map((r) => r.detail);
  const failures = results.filter((r) => !r.ok);

  const meta = { date: editionDate, sourceUrl: layoutUrl };
  if (articles.length > 0) {
    fs.writeFileSync(path.join(outDir, 'articles.json'), JSON.stringify({
      date: editionDate,
      source: '人民日报电子版',
      fetchedAt: new Date().toISOString(),
      pages: selectedPages.map((p) => ({ page: p.page, title: p.title, url: p.url })),
      articles,
    }, null, 2) + '\n', 'utf8');
    fs.writeFileSync(path.join(outDir, 'articles.md'), buildMarkdown(meta, articles) + '\n', 'utf8');
  }

  if (opts.pdf) {
    const pdfDir = path.join(outDir, 'pdf');
    fs.mkdirSync(pdfDir, { recursive: true });
    const pdfTargets = pageResults.filter(({ parsed }) => parsed.pdfUrl);
    await mapLimit(pdfTargets, opts.concurrency, async ({ page, parsed }) => {
      try {
        const { data } = await fetchResource(parsed.pdfUrl, { ...opts, binary: true });
        const file = path.join(pdfDir, `${editionDate}-${page.page}.pdf`);
        fs.writeFileSync(file, data);
        console.log(`PDF 已保存：${file}`);
      } catch (err) {
        console.error(`PDF 下载失败：第 ${page.page} 版 - ${err.message}`);
      }
    });
  }

  if (articles.length > 0) {
    console.log(`\n输出目录：${outDir}\n  - articles.md\n  - articles.json`);
  }
  if (failures.length > 0) {
    console.error(`有 ${failures.length} 篇文章抓取失败。`);
    process.exitCode = 1;
  }
}

// Hexo 会把 scripts/ 下所有 .js 作为插件加载（并注入 hexo 参数），
// 仅在命令行直接运行时触发抓取，避免 hexo generate 时误执行。
if (typeof hexo === 'undefined') {
  main().catch((err) => {
    console.error(`抓取失败：${err.message}`);
    process.exitCode = 1;
  });
}
