// Turns a checkout of github.com/PetrLaskevic/LA2-poznamky into pages under content/la2/.
//
// The notes were written against VS Code's Markdown preview, so they are rendered
// here with the very same engine: markdown-it + @vscode/markdown-it-katex, with the
// options VS Code uses. Hugo then receives ready HTML (content/la2/*.html) and only
// wraps it in the theme, so the math looks exactly like in the VS Code preview —
// none of the GitHub/Goldmark differences ($$ blocks with blank lines, `|`, `_`, `\\`).
//
//   node scripts/sync-notes.mjs [path-to-notes-checkout]   (default: ./LA2-poznamky)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import MarkdownIt from 'markdown-it';
import mdKatexModule from '@vscode/markdown-it-katex';
const mdKatex = mdKatexModule.default ?? mdKatexModule; // CommonJS package

const SRC = path.resolve(process.argv[2] ?? 'LA2-poznamky');
const OUT = path.resolve('content/la2');
const SECTION = '/la2/';
const REPO_URL = 'https://github.com/PetrLaskevic/LA2-poznamky';

if (!fs.existsSync(path.join(SRC, 'README.md'))) {
  console.error(`No notes found at ${SRC}. Clone them first:\n  git clone ${REPO_URL} LA2-poznamky`);
  process.exit(1);
}

// ---------------------------------------------------------------- helpers
const slugOf = file => file.replace(/\.md$/i, '').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
const urlOf = file => file === 'README.md' ? SECTION : `${SECTION}${slugOf(file)}/`;

function lastCommitDate(file) {
  try { return execFileSync('git', ['-C', SRC, 'log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim(); }
  catch { return ''; }
}

function pngSize(file) { // width/height from the PNG header, avoids layout jumps while images load
  try {
    const b = Buffer.alloc(24); const fd = fs.openSync(file, 'r'); fs.readSync(fd, b, 0, 24, 0); fs.closeSync(fd);
    return b.toString('ascii', 12, 16) === 'IHDR' ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : null;
  } catch { return null; }
}

const yaml = s => JSON.stringify(s); // a JSON string is a valid YAML scalar
function frontMatter(fields) {
  const lines = Object.entries(fields).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) =>
    typeof v === 'object'
      ? `${k}:\n` + Object.entries(v).map(([a, b]) => `  ${a}: ${typeof b === 'string' ? yaml(b) : b}`).join('\n')
      : `${k}: ${typeof v === 'string' ? yaml(v) : v}`);
  return `---\n${lines.join('\n')}\n---\n`;
}

// First "# Heading" becomes the page title (PaperMod prints the title itself).
function takeTitle(md) {
  const m = md.match(/^﻿?#[ \t]+(.+?)[ \t#]*\r?\n/m);
  if (!m) return { title: null, body: md };
  return { title: m[1].trim(), body: md.slice(0, m.index) + md.slice(m.index + m[0].length) };
}

// ---------------------------------------------------------------- renderer
// Same setup as VS Code's built-in preview + its markdown-math extension.
const md = new MarkdownIt({ html: true, linkify: true, typographer: false, breaks: false });
mdKatex(md, { globalGroup: true, enableBareBlocks: true, enableFencedBlocks: true, throwOnError: false, strict: 'ignore' });

const problems = [];
let currentFile = '';
const isRelative = u => u && !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(u);

// Relative images -> /la2/<file>; the files are published by the static mount in hugo.toml.
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const t = tokens[idx];
  const src = t.attrGet('src');
  if (isRelative(src)) {
    const file = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\.\//, '');
    if (!fs.existsSync(path.join(SRC, file))) problems.push(`${currentFile}: image "${src}" not found`);
    t.attrSet('src', SECTION + file.split('/').map(encodeURIComponent).join('/'));
    const size = /\.png$/i.test(file) && pngSize(path.join(SRC, file));
    if (size) { t.attrSet('width', String(size.w)); t.attrSet('height', String(size.h)); }
  }
  t.attrSet('loading', 'lazy');
  t.attrSet('decoding', 'async');
  t.attrSet('alt', self.renderInlineAsText(t.children, options, env));
  return self.renderToken(tokens, idx, options);
};

// Links to sibling notes ("Determinanty.md") -> their page on the site.
const defaultLinkOpen = md.renderer.rules.link_open ?? ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const t = tokens[idx];
  const href = t.attrGet('href');
  if (isRelative(href)) {
    const [p, frag] = href.split('#');
    const file = decodeURIComponent(p).replace(/^\.\//, '');
    if (/\.md$/i.test(file)) {
      if (!fs.existsSync(path.join(SRC, file))) problems.push(`${currentFile}: link "${href}" points to a missing note`);
      t.attrSet('href', urlOf(file) + (frag ? `#${frag}` : ''));
    } else if (fs.existsSync(path.join(SRC, file))) {
      t.attrSet('href', SECTION + encodeURI(file) + (frag ? `#${frag}` : ''));
    }
  } else if (/^https?:/i.test(href)) {
    t.attrSet('target', '_blank');
    t.attrSet('rel', 'noopener');
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

// Heading ids, so PaperMod's table of contents and anchor links work.
md.core.ruler.push('heading_ids', state => {
  const used = new Map();
  state.tokens.forEach((t, i) => {
    if (t.type !== 'heading_open') return;
    const text = state.tokens[i + 1].children.filter(c => c.type === 'text' || c.type === 'code_inline').map(c => c.content).join('');
    let id = text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-') || 'sekce';
    const n = used.get(id) ?? 0; used.set(id, n + 1);
    if (n) id += `-${n}`;
    t.attrSet('id', id);
  });
});

function render(file, markdown) {
  currentFile = file;
  const html = md.render(markdown);
  const errors = [...html.matchAll(/<span class="katex-error" title="([^"]*)"/g)];
  for (const e of errors) problems.push(`${file}: KaTeX error: ${e[1].replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')}`);
  return html;
}

// ---------------------------------------------------------------- write pages
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Order = numbered list in README ("1. [Determinanty](Determinanty.md)")
const readme = fs.readFileSync(path.join(SRC, 'README.md'), 'utf8');
const order = [...readme.matchAll(/^\s*\d+\.\s*\[[^\]]*\]\(([^)]+\.md)\)/gm)].map(m => decodeURI(m[1]));
const editLink = file => ({ URL: `${REPO_URL}/blob/main/${encodeURI(file)}`, Text: 'Zdroj na GitHubu', appendFilePath: false });

const { title: readmeTitle, body: readmeBody } = takeTitle(readme);
fs.writeFileSync(path.join(OUT, '_index.html'), frontMatter({
  title: readmeTitle ?? 'Poznámky k LA2',
  description: 'Poznámky k přednášce Lineární algebra 2 (prof. Fiala, MFF UK)',
  lastmod: lastCommitDate('README.md'),
  math: true,
  editPost: editLink('README.md'),
}) + render('README.md', readmeBody));

let count = 0;
for (const file of fs.readdirSync(SRC).filter(f => /\.md$/i.test(f) && f !== 'README.md')) {
  const { title, body } = takeTitle(fs.readFileSync(path.join(SRC, file), 'utf8'));
  const idx = order.indexOf(file);
  fs.writeFileSync(path.join(OUT, `${slugOf(file)}.html`), frontMatter({
    title: title ?? file.replace(/\.md$/i, '').replaceAll('_', ' '),
    url: urlOf(file),
    weight: idx === -1 ? 100 : idx + 1,
    lastmod: lastCommitDate(file),
    math: true,
    ShowToc: true,
    editPost: editLink(file),
  }) + render(file, body));
  count++;
}

// KaTeX stylesheet + fonts from the exact KaTeX version used above.
// (resolved from the plugin, which may bring its own KaTeX version)
const pluginRequire = createRequire(createRequire(import.meta.url).resolve('@vscode/markdown-it-katex'));
const katexDir = path.dirname(pluginRequire.resolve('katex/package.json'));
const katexOut = path.resolve('static/katex');
fs.rmSync(katexOut, { recursive: true, force: true });
fs.cpSync(path.join(katexDir, 'dist/katex.min.css'), path.join(katexOut, 'katex.min.css'));
fs.cpSync(path.join(katexDir, 'dist/fonts'), path.join(katexOut, 'fonts'), { recursive: true });
const katexVersion = JSON.parse(fs.readFileSync(path.join(katexDir, 'package.json'), 'utf8')).version;

console.log(`sync-notes: ${count + 1} pages from ${SRC} -> content/la2 (KaTeX ${katexVersion})`);
const gha = !!process.env.GITHUB_ACTIONS;
for (const p of problems) console.log(gha ? `::warning::${p}` : `WARNING ${p}`);
if (process.argv.includes('--strict') && problems.length) process.exit(1);
