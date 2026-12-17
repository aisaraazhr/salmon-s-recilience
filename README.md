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
- `games/salmon/`: the existing WebGL build, embedded only after the visitor chooses Play.

The homepage honours reduced-motion settings and provides tap interaction on touch devices. Its animation logic is original code inspired by the supplied motion references; no template source was copied.

## Update the game

Build WebGL from the separate Unity project, then replace the contents of `games/salmon/` together. Keep `Build/` paths relative to the game page. The build uses Unity's decompression fallback for static hosting. Commit and push to `main`; the existing GitHub Pages branch publication updates the site.

Figma is the design source; code changes do not automatically modify Figma.
