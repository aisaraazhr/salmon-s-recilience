# Salmon’s Resilience

Original oil-pastel salmon website, implemented from the SALMON 2026 Figma layout. Vanilla HTML, CSS and JavaScript; no build step.

Live website: https://aisaraazhr.github.io/salmon-s-recilience/

Unity source: https://github.com/aisaraazhr/salmon-the-way-home

## Preview

Serve this directory over HTTP (for example, `python -m http.server 8220`), then open the displayed localhost URL. Opening `index.html` directly as a file cannot load Unity WebGL correctly.

## Editing

- `index.html`: content, semantic sections and relative asset paths.
- `style.css`: original grey/orange palette, Inter Tight typography and responsive layouts.
- `scroll.js`: hero hover, fish cursor, word transition, pixel waves, chapter states and game loading.
- `assets/design/`: locally downloaded Figma assets; no temporary URLs at runtime.
- `motion.css`: larger fish, inertial transitions and pinned profile chapters.
- `games/salmon/`: WebGL game, loaded automatically when visitors approach its section.

The homepage honours reduced-motion settings and provides tap interaction on touch devices. Its animation logic is original code inspired by the supplied motion references; no template source was copied.

Music and effects start at 100% in the game settings. Browsers may suspend audio until a real click, tap or key press; a small Sound on control appears when needed. The site never changes system volume. Lenis is distributed locally under its included MIT licence in `assets/vendor/`.

## Update the game

Build WebGL from the separate Unity project, then replace the contents of `games/salmon/` together. Keep `Build/` paths relative to the game page. The build uses Unity's decompression fallback for static hosting. Commit and push to `main`; the existing GitHub Pages branch publication updates the site.

Preserve `embedded-audio.js`, `embedded-scroll.js` and their script tags before Unity's loader. The source repository's SalmonRiver WebGL template includes these integrations. Embedded mode (`?embedded=1`) avoids stealing focus and forwards wheel/trackpad scrolling to the website; standalone and fullscreen play retain their own canvas behaviour.

Figma is the design source; code changes do not automatically modify Figma.
