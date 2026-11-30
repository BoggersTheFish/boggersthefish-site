# BoggersTheFish studio

The studies are frame-pure Raea compositions. Each direction has a wide and phone entry point. `studies.tsx` contains the layouts and illustrations. `geometry.ts` contains the fish cross sections and the curve shared with the site’s drawing table.

Use the Raea engine alone on Linux x86_64, with glibc 2.39 or newer, AVX and a Vulkan-capable GPU. The exported assets were rendered with 0.1.1. Version 0.1.13 was additionally tested for stills on both GPUs and for the web target. Its optional post-render report hook returned an SDK import error during video export on this installation. Download the official release archive and its matching checksum from [Raea’s GitHub releases](https://github.com/shinyobjectz/raea/releases). Set `RAEA_BIN` to the binary from that release for a side-by-side install.

```sh
raea context studio
raea check studio/pressroom.tsx --quick
raea render studio/pressroom.tsx --at 65 -o review/pressroom.png
raea render studio/pressroom-phone.tsx --at 65 -o review/pressroom-phone.png
raea app check studio/archive-gallery.tsx --target web --png review/gallery/
studio/render.sh /path/to/your/review/production
```

The web target above runs the archive study on Blitz/Bevy and applies three scripted selections. The public site uses HTML, CSS and SVG for the same gallery interaction and the drawing table. The Raea clips are H.264, silent, and all playback is visitor initiated. Retain a production review directory for each render pass.

## Sources

- Fish, gallery, terrain, plot, social image and PRIME concept diagram were drawn in the studio. The plot is a polar curve, not a research result. The PRIME sequence illustrates the proposal–verification–record distinction on accepting a change. Read the case study for the alternatives and the evidence.
- The Season 1 spawn image is the original [Enthusia SMP gallery image](https://enthusia.info/assets/screenshots/slide-01.webp). `public/exhibits/enthusia-season-one.webp` is a 1200 × 750 derivative. The captions credit Enthusia SMP. The terrain sketch separately illustrates the manual’s block geometry.
- Instrument Serif and Inter are self-hosted. Their OFL texts are in `src/app/fonts/`.

## Other studio tools

[Penpot](https://penpot.app/) has strong collaborative layout and vector editing. For this pass the compositions themselves were the editable mockups. [Blender](https://www.blender.org/) 4.0.2 started successfully on this workstation and is suited to a more extensive architectural scene. The geometry here benefits from plain source paths and a small render. [Inkscape](https://inkscape.org/) is suitable for editing the fish mark or preparing a print-ready variant. The SVG mark and procedural paths are directly editable.
