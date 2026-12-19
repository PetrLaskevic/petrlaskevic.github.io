# petrlaskevic.github.io

Personal site, built with [Hugo](https://gohugo.io/) and the
[PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme, deployed to GitHub Pages by
[.github/workflows/deploy.yml](.github/workflows/deploy.yml).

## Where things live

| What | Where |
| --- | --- |
| Blog posts | `content/posts/*.md` (math works: `$...$`, `$$...$$`) |
| Algorithm visualisations list | `content/projects.md` (the visualisations are their own repos/Pages) |
| LA2 notes | [`la2/`](la2/): plain Markdown + images, nothing site-specific (formerly the separate repo LA2-poznamky, imported with its history) |
| Site settings, menu, home page | `hugo.toml` |
| Theme | `themes/PaperMod` (git submodule, pinned on purpose: update it when you choose to) |

## How the notes get in

`la2/` stays plain Markdown. On every build, `scripts/sync-notes.mjs` renders it with
**the same engine as VS Code's Markdown preview** (markdown-it + `@vscode/markdown-it-katex`)
into `content/la2/*.html`. Hugo then only wraps that HTML in the theme, so formulas look exactly
like in VS Code (GitHub's renderer differs: `$$` blocks with blank lines, `|`, `_` and `\\` inside
math break there).

Any push to `main`, notes included, rebuilds and deploys the site. You can also run the workflow
by hand from the Actions tab.

## Local preview

Needs Node 20+ and Hugo extended 0.158+.

```sh
git clone --recurse-submodules https://github.com/PetrLaskevic/petrlaskevic.github.io
cd petrlaskevic.github.io
npm ci
npm run dev        # renders the notes, then `hugo server -D` on http://localhost:1313
```

Edited a note? Run `npm run sync` again (Hugo's live reload picks up the result).
`node scripts/sync-notes.mjs --strict` exits with an error if a note has a KaTeX error, a missing
image or a broken link to another note (normally these are only warnings).
