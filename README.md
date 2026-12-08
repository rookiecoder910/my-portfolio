# Manas Kumar — Portfolio

A static personal portfolio focused on mobile applications and client work, followed by embedded software, applied ML, and healthcare research. The reference-led layout introduces an original 3D avatar inspired by Manas's portrait, while retaining the existing Apple palette, light/dark themes, and Blue/Violet/Teal accents.

Built with HTML, CSS, and JavaScript. No installation or build step is required.

## Preview locally

```sh
python -m http.server 5173 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:5173) in a browser. Serve over HTTP so local ES modules can load.

## Content and implementation

- `index.html`: personal introduction, real portrait, career timeline, Habibti/NeuroScan/CropSense cards, secondary architecture study, MediLedger/research, technology groups, downloads, and real contact links.
- `style.css`: responsive layout, retained appearance tokens, and accessibility preferences.
- `folio.js`: ES-module entry for motion, appearance preferences, mobile navigation, email copying, section navigation state, and independent 3D module initialization.
- `cursor.mjs`: spring-following butterfly cursor with a precise hotspot, finite wing flutter, and native-cursor accessibility fallbacks.
- `motion.mjs`: native-scroll avatar handoff, WAAPI word and grouped entrances, rolling navigation labels, header visibility, and reading/career progress.
- `avatar.mjs`: original procedural portrait-inspired avatar with swept black hair and glasses.
- `scene.mjs`: interactive handset and software-layer study in the work section.
- `spring.mjs`: shared exact critically damped spring integration.
- `vendor/three/`: locally served Three.js 0.186.0 modules and upstream MIT license. Vendored minified `three.core.min.js` is named `three.core.js` to match its import.
- `mypfp.jpeg`: real portrait used in About and as the avatar fallback.
- `assets/logos/`: original app icons; provenance is recorded in `assets/logos/SOURCES.md`.
- `my_resume-16oct.pdf`: supplied resume served by all resume links.
- `PRODUCT.md`, `DESIGN.md`, and `.impeccable/design.json`: content constraints, visual system, and component previews.

The desktop hero places the name left, the avatar centrally, and the developer role right; mobile stacks them. The layout takes inspiration from [Kalpick Sharma's portfolio](https://kalpicksharma.netlify.app/). The avatar is an original procedural interpretation of the supplied portrait.

Contact uses email and telephone links. Copy email appears where the Clipboard API is supported; no contact-form backend is configured. Real social links are retained because the resume contains placeholder handles. Existing APK links remain without unverified version or size claims. The patent application is published; the paper is submitted.

## Scroll and transitions

Native scrolling and smooth anchors connect the existing sections. At desktop widths of at least 1025px, the avatar translates, shrinks, and turns from the hero into About; reverse scrolling reverses the sequence. The About portrait remains visible on smaller screens, with reduced motion, and if WebGL fails.

Masked headings reveal once over 800ms with 50ms word staggering. Grouped content reveals over 700ms, with 70ms staggering for cards and skills. Hero copy enters over 800ms; navigation links enter over 700ms. Navigation labels roll on hover over 250ms. The header retreats on downward scroll and returns on upward scroll or focus over 250ms. A 1px career rail and 2px reading-progress line track scroll through direct scale transforms. Card hover uses 250ms, artwork zoom 500ms, arrows 180ms, and theme surfaces 250ms.

Content is visible by default. Reduced motion removes spatial choreography and transitions, makes anchors immediate, and cancels active reveal animations. Scroll updates request a frame only after input or measurement changes; the existing 3D springs, offscreen suspension, and resource cleanup remain in place.

## Butterfly cursor

On fine mouse pointers, an accent-colored butterfly follows through a settling spring while a small hotspot stays precisely at the pointer position. Wings flutter only during settling, change to the theme text color over links and controls, and fold while pressed. Native cursors remain on touch devices, with reduced motion or forced colors, and over inputs, editable text, and selects. The butterfly remains visible over both 3D canvases, including during captured-pointer dragging. Keyboard input, blur, pointer leave, cancellation, and hidden tabs hide the butterfly and clear its pressed state. Animation frames stop at rest; final page exit cancels pending frames and removes listeners and the cursor.

The existing scroll and entrance motion is unchanged. Syntax, site, spring, and mocked-browser checks passed; appearance and feel have not been visually verified because local browser use is disabled by Work settings.

## Glass materials

Light and dark themes have separate tinted chrome, dense reading-panel, and compact-control materials. Navigation uses 24px blur / 160% saturation (18px / 150% on mobile); project cards and the contact invitation use 20px / 140%; segmented controls and the scroll cue use 16px / 150%. Stationary accent washes behind work and contact reveal depth. Header buttons use tinted fills without an additional backdrop filter. Reduced transparency, increased contrast, and unsupported backdrop filters use opaque surfaces.

Source CSS, site checks, and glass-text contrast calculations were checked; the minimum calculated glass-text contrast is 5.06:1 over worst-case black/white backdrop extremes. Visual testing remains unavailable because local browser use is disabled by Work settings, so appearance has not been visually verified.

## Interactive 3D

- Move a fine pointer over the avatar to turn its head and gaze. Focus its canvas and use Left/Right arrows; Home resets it.
- Drag the work-section handset horizontally, or use Left/Right arrows while its canvas is focused. Home and Reset view restore orientation.
- Device / Layers switches between assembled and expanded software architecture.
- Habibti / NeuroScan / CropSense changes the study, original app branding, live summary, and project anchor. Each card's Explore in 3D action selects its study.
- Theme and accent preferences persist locally in the browser.
- Finite entrances and input-driven springs settle to rest, then rendering stops. Both scenes suspend offscreen and in hidden tabs and release resources on final page exit. There is no continuous idle animation.
- Reduced motion snaps scene positions to targets and disables avatar pointer-follow. Reduced transparency and increased contrast make glass materials opaque and remove accent washes.
- The avatar falls back to the real portrait, and the architecture study falls back to a static CSS device if WebGL or module loading is unavailable. Context loss reveals the relevant fallback. Portfolio content remains independent of both scenes.

Software screens are labeled illustrative architecture studies, not application screenshots. Runtime rendering uses locally vendored modules without a third-party CDN.

## Checks

```sh
node checks/motion.mjs
python checks/site.py
```

## Deployment

Current production hosting is Vercel: [Manas Kumar portfolio](https://manas-portfolio-sooty.vercel.app).

The linked Vercel project is `manas-portfolio`. The local `.vercel/` link is ignored by Git. `vercel.json` serves the static site, and `.vercelignore` excludes review artifacts, checks, development notes, and unused legacy assets. GitHub Pages was the earlier deployment target.

To publish future changes from the linked checkout:

```sh
vercel deploy --prod --yes
```

The hero photo fallback starts hidden while the avatar initializes, and appears only on WebGL/module failure or context loss; a noscript portrait supports visitors without JavaScript. This prevents a portrait flash on refresh.

The page uses a native Apple-inspired scrollbar:20px track with a12px rounded thumb and56px minimum grip in Chromium/WebKit, with neutral light/dark hover and active colors. Firefox keeps its native auto-width scrollbar with theme colors. Scrolling and dragging remain native.
