# Weberaise

The site uses Astro and local media. It builds static pages and needs no API keys. Development and production previews were tested with Node 24.19.

## Local setup

Run these commands from the project folder. The existing workspace already has dependencies installed.

```sh
npm ci
npm run dev
```

To check the site and serve the optimized output locally, run

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4328 --ignore-lock
```

Use the address printed by Astro. Select a different port if another preview is running. The contents of `dist/` can be served from the root of a static host that supports directory indexes and `404.html`. Use a local server when previewing because assets have root-relative URLs.

## Adding work

1. Add a new object to `projects` in `src/data.ts`. Use a unique lowercase slug with hyphens. The slug becomes the public project URL. Keep established slugs stable.
2. Make a folder under `public/media/` with that slug. Add `showcase-poster.webp`, `browse.mp4`, `showcase.mp4` and `detail.webp`. Use the same wide aspect ratio as the existing 1280 × 628 captures. The first image should make sense without playback. Use a short silent H.264 preview, a full silent walkthrough and a second clear still. Provide meaningful alt text and explain the interaction in the description. The still field records the time of the chosen detail frame in seconds.
3. The first three entries appear on the homepage. The first appears at full width. Supporting previews open farther into the viewport. The full list, individual pages and next project links follow the same order. The tone value colors the link to that project. Use a light color for contrast.
4. Run the checks and build. Open the project from the work index, try the preview with both keyboard and touch, play the long film, check the live URL and navigate back. The homepage showreel is a separate editorial cut. If replacing it, update `public/reel.mp4` and its duration and description in `src/components/Reel.astro`.

## Content and contact

Change the phone, WhatsApp destination, profiles, projects or services in `src/data.ts`. The founder profile lives in `src/components/Founder.astro`. The homepage, service and footer links open WhatsApp for visitors to send their own messages. There is no lead database, tracker or email service.

The mark is from the Weberaise logo pack. The portrait and portfolio footage come from Weberaise's project materials. The current founder image uses a chest-up CSS crop of the supplied original. The showreel link thumbnail uses the Porsche detail frame in global.css. Geist is locally hosted with its license in `public/geist-license.txt`.

## Navigation and motion

The fixed header shows reading progress and a return arrow after scrolling. Let’s talk opens WhatsApp, LinkedIn and Instagram choices. Edit the destinations in `src/data.ts`. Shared interaction logic lives in `src/interactions.ts`. The opening drawing uses `src/contour.ts` and `src/components/Contour.astro`. The footer and Contact page use a static halftone of the Weberaise mark in `src/components/Signoff.astro`. Native scroll brings the opening lines together before the first project. Pointer movement reveals alternate ink on real text. Supporting project crops and the founder portrait start opening when their top edge reaches 66% of the viewport height. Reduced motion keeps the completed frames.

## Playback

Gallery previews preload near the viewport and play one at a time. Project walkthroughs start muted in view. Click or tap the paused film to resume. Reduced motion and supported data-saving preferences disable automatic playback. The 8-second previews are silent 960 × 472 H.264 exports from the walkthroughs. Keep the original framing. The players use black behind contained media and hide the poster during play and manual pause. A failed preview can be retried from the same control. The explicit play controls also work with reduced motion.

The animated contour uses a module worker and OffscreenCanvas where supported. The main-thread canvas renderer covers older browsers and the original SVG is available with scripts disabled, reduced motion or paused motion. Use the pause button between the scroll cue and local time. The hero renderer in `src/paint.ts` redraws on scroll and size changes. CSS moves the existing surface gently while idle and in response to a pointer.
