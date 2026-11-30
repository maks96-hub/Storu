# STORU Maison — luxury furniture website (portfolio concept)

Concept website for a premium furniture house, inspired by the editorial style of brands like RH, Minotti and Poliform.
The brand, products, prices and addresses are fictional.

**Run locally:** `python3 -m http.server` in this folder, then open http://localhost:8000
(a local server is needed for the 3D model to load).

## Highlights
- Preloader, line-mask headline reveal, Ken Burns hero with parallax
- Custom cursor with contextual labels, magnetic buttons
- Word-by-word scroll reveal, clip-path image reveals with inner parallax, animated counters
- Pinned horizontal-scroll collections (desktop) / swipe carousel (mobile)
- **3D Studio:** a real velvet sofa (glTF, PBR + sheen) you can rotate with a finger or mouse,
  pinch to zoom, and switch between five velvet colours live (KHR_materials_variants)
- Filterable product grid, quick view, persistent shopping bag
- Galleries list with a cursor-following image preview
- Fully responsive, keyboard accessible, respects `prefers-reduced-motion`

## Stack
HTML, CSS, vanilla JS, three.js r147 (vendored). No build step.

## Credits
- 3D model “Glam Velvet Sofa” by Wayfair — CC BY 4.0, from the Khronos glTF Sample Assets.
- Photography from open stock/demo sources, used for a non-commercial portfolio concept.

## Performance
`npm install && npm run build` bundles the 3D viewer and writes a minified site to `dist/` (deploy that folder).
- Photos are WebP in two sizes with `srcset`, plus a portrait hero crop for phones
- three.js is tree-shaken into `assets/js/studio.js` and loaded only when the 3D section approaches
- 3D model textures re-encoded (`scripts/compress_glb.py`): 3.1 MB → 0.24 MB
- Scroll work is throttled to one frame and limited to on-screen elements; the 3D canvas renders only when something moves
- Full page weight: ~9.4 MB → ~1.7 MB (desktop)
