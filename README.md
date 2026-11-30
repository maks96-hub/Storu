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
