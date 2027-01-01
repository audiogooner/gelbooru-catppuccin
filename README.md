# Gelbooru — Catppuccin Mocha

SCSS source for a Gelbooru UserStyle, with a Violentmonkey userscript that live-injects compiled CSS while you edit.

## Develop

```bash
npm install
npm run dev
```

Then open [http://127.0.0.1:3847](http://127.0.0.1:3847) and install the userscript from that page in Violentmonkey ([http://127.0.0.1:3847/dev.user.js](http://127.0.0.1:3847/dev.user.js)). Open [gelbooru.com](https://gelbooru.com) — changes under `src/` and bundle changes in `style.config.mjs` compile and inject automatically. A Sass or configuration error leaves the last good bundle in place. The exported CSS files only change when you release.

Reinstall the userscript if you still have the old copy. Overlay markers are `data-userstyle-dev`, and the install URL is `/dev.user.js`.

A small status dot sits in the top-right of Gelbooru pages (**Alt+Shift+D**). From there you can turn the theme off, black out media, disable individual page bundles, or disable Gelbooru’s own CSS, without uninstalling anything. Drag the dot (or the panel header) to move it; **×** hides it until **Alt+Shift+D**; **Reset** restores position. **All** walks every `snapshotPages` entry in this tab (explorers read links from seed pages; **Stop** cancels).

Disable any installed copy of the exported UserStyle while developing, or the two will fight.

```bash
npm run check    # chrome test + catalog doctor + style lint
```

## Page styles

Per-page SCSS bundles, layout families, tokens, and selector conventions: [`docs/PAGE_STYLE_GUIDE.md`](docs/PAGE_STYLE_GUIDE.md).

## Page snapshots

Slimmed HTML + original Gelbooru CSS live in [`snapshots/`](snapshots/INDEX.md). They exist so selectors can be written against the real DOM without keeping megabytes of thumbnails, script bodies, and ads.

```bash
npm run snapshot:fetch                 # public pages
npm run snapshot:fetch -- --only help  # one page
npm run snapshot:fetch -- --force      # overwrite live Alt+Shift+S captures
```

On any Gelbooru tab with the dev userscript and server running, **Alt+Shift+S** captures the live DOM (after JS, ads, and login state). Overlay **All** queues every `snapshotPages` entry in the current tab (explorers read links from seed pages).

`npm run doctor` reports page files that are not registered, broken `@-moz-document` matchers, and bundles that still need a snapshot.

## Selector hover previews

Captured element screenshots can show up when you hover a selector in `src/**/*.scss`.

```bash
npm run preview:install    # once; then reload the Cursor window
```

After that, **Alt+Shift+S** also screenshots matching elements into `snapshots/previews/` (gitignored). Hover a rule to see the last capture. Turn off **Black out media** first if you want post thumbnails visible in the preview.

## Style preview

A 16:9 WebP of the posts list, for a [userstyles.world](https://userstyles.world) preview. `userstyle-dev preview` takes the frame, injects the theme, and writes WebP quality 100. This project’s hook (`scripts/preview.mjs`) loads the posts and swaps on-screen thumbnails for the original files. The default frame is a 1024×576 window (three thumbnail columns) at 2×, so the file is 2048×1152. `--scale` can go up to 16 (16384×9216) before Chromium refuses the shot. The first run needs `npx playwright install chromium`.

```bash
npm run preview:shot -- --query "rating:general" --search "rating:general"
npm run preview:shot -- --query "bbmasa rating:general" --search "bbmasa" --scale 3
```

`--query` is the tag search that loads the posts. `--search` is the text in the search box; it defaults to the query. The image is written to `preview/post-list.webp` (gitignored). userstyles.world asks that preview images stay suitable for a general audience.

## Export

```bash
npm run export
```

Writes an expanded Stylus/Violentmonkey UserStyle to `gelbooru.user.css` (git / review) and a minified install copy to `gelbooru.min.user.css`.

## Release

```bash
npm run release -- patch            # or minor, major, 1.2.3
npm run release -- patch --dry-run  # summary only
```

Runs `npm run check`, bumps the version, exports both files, and shows the changes. After you confirm, it commits, tags, and pushes. userstyles.world picks up the new version within about four hours, and GitHub creates a release from the tag.

Don’t commit exported CSS between releases. CI fails if a new version does not match its source.

## Lint

```bash
npm run lint:styles              # errors in full; warning counts
npm run lint:styles -- --update-baseline # accept the current warnings
```

Compiles each page bundle and reports duplicate selectors, copied declaration blocks, rules that already live in `base.scss`, and selectors that miss the page snapshot. See [`docs/LINT.md`](docs/LINT.md).
