# The Art of Fragrance — Remotion commercial

A 60-second, 1080 × 1920, 30 fps vertical film project. The art direction uses layered charcoal/black environments, restrained gold light, marble-inspired reflective staging, slow product movement, hero reveals, paired compositions, and a final collection frame. Product photographs are displayed with `object-fit: contain` so the source bottle geometry and labels are not cropped or reshaped.

## Product photographs required

The repository did not contain the 10 supplied product photographs when this project was assembled. To render the film, add the original photographs (no generated replacements) under `public/perfumes/` using these exact filenames and in this exact order:

1. `01-lattafa-tharwah.jpg` — Lattafa Tharwah
2. `02-ishq-al-shuyukh-silver.jpg` — Ishq Al Shuyukh Silver
3. `03-lattafa-nebras.jpg` — Lattafa Nebras
4. `04-khalid-niche-emarati.jpg` — Khalid Niche Emarati
5. `05-veneno-scarlet.jpg` — Veneno Scarlet
6. `06-hayaam-niche-emarati.jpg` — Hayaam Niche Emarati
7. `07-riiffs-noor.jpg` — Riiffs Noor
8. `08-riiffs-momento.jpg` — Riiffs Momento
9. `09-armaf-precieux-i.jpg` — Armaf Precieux I
10. `10-lattafa-art-of-universe.jpg` — Lattafa Art of Universe

Keep the original photo proportions and resolution. JPG, PNG, and WebP files are all fine; if you use another extension, update the corresponding filename in `src/PerfumeFilm.tsx`. Do not substitute sample or stock assets.

## Setup and render

Requires Node.js 18+ and the browser libraries needed by Remotion/Chromium. Install dependencies with `npm install`. Then:

- Preview/edit: `npm start`
- Render H.264 MP4: `npm run render`
- Render a still for inspection: `npm run still`

The render command writes `out/dark-luxury-perfume-film.mp4`. The composition is exactly 1800 frames (60 seconds at 30 fps). For environments missing Chromium system dependencies, install the appropriate Chromium/Remotion runtime libraries first.

## Structure

- `src/PerfumeFilm.tsx` — art direction, reusable product/hero/pair scenes, opening and finale.
- `src/Root.tsx` — 1080 × 1920 composition registration.
- `src/index.ts` — Remotion entry point.
- `remotion.config.ts` — render settings.

## Audio

No licensed or original audio master was included with the available repository inputs. The project currently renders as a silent picture master; add a cleared original score and designed sound effects as a separate audio pass before publishing. No music asset is fabricated or claimed to be present.

## Quality check before delivery

After adding the source photos, preview all 1800 frames and verify source order, image loading, label legibility, safe margins, and the final all-products frame. The final card uses a 5 × 2 vertical grid so all ten actual photographs remain represented without cropping or deforming the bottles.
