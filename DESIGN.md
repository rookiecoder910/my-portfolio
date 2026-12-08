---
name: Manas Kumar Portfolio
description: Personal spatial portfolio with an original portrait-inspired avatar, Apple palette, and accessible interaction.
colors:
  action-blue: "#0071e3"
  link-blue: "#0066cc"
  action-hover: "color-mix(in srgb, var(--button) 85%, #000)"
  white: "#fff"
  cool-paper: "#f5f5f7"
  surface: "#fff"
  ink: "#1d1d1f"
  secondary-ink: "#65656c"
  divider: "#d9d9de"
  navigation-glass: "rgba(245,245,247,.88)"
  lavender: "#eeecf6"
  lavender-ink: "#332c48"
  lavender-muted: "#625a74"
  dark-action-blue: "#2e6ed6"
  scene-blue: "#a6c5ff"
  violet-link: "#6643bf"
  violet-action: "#7048c7"
  violet-scene: "#c1acf7"
  dark-violet-link: "#c7b1ff"
  dark-violet-action: "#7750d1"
  teal-link: "#006e5a"
  teal-action: "#00775e"
  teal-scene: "#92dbce"
  dark-teal-link: "#8cddcb"
  dark-background: "#090b10"
  dark-surface: "#11151c"
  dark-ink: "#f1f3f7"
  dark-secondary-ink: "#9da5b5"
  dark-divider: "#2b313c"
  dark-link-blue: "#a6c5ff"
  dark-navigation-glass: "rgba(9,11,16,.88)"
  dark-lavender: "#141a27"
  dark-lavender-ink: "#eef1fa"
  dark-lavender-muted: "#aab4ce"
  glass-chrome: "rgba(250,250,252,.8)"
  glass-panel: "rgba(255,255,255,.8)"
  glass-control: "rgba(255,255,255,.76)"
  glass-edge: "rgba(255,255,255,.88)"
  glass-outline: "rgba(70,80,105,.16)"
  glass-highlight: "rgba(255,255,255,.8)"
  glass-label: "#424958"
  ambient: "color-mix(in srgb,var(--scene-accent) 35%,transparent)"
  dark-glass-chrome: "rgba(15,19,27,.82)"
  dark-glass-panel: "rgba(22,28,39,.82)"
  dark-glass-control: "rgba(32,39,52,.82)"
  dark-glass-edge: "rgba(232,240,255,.2)"
  dark-glass-outline: "rgba(210,225,255,.14)"
  dark-glass-highlight: "rgba(235,244,255,.13)"
  dark-glass-label: "#c3ccdd"
  dark-ambient: "color-mix(in srgb,var(--scene-accent) 10%,transparent)"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "clamp(3rem, 4.5vw, 4.4rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-.035em"
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "clamp(2.25rem, 4vw, 3.6rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-.035em"
  title:
    fontSize: "1.7rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-.035em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "100%"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontSize: ".75rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: "5px"
  chip: "6px"
  surface: "16px"
  invitation: "20px"
  pill: "99px"
  circle: "50%"
spacing:
  compact: ".5rem"
  base: "1rem"
  medium: "1.5rem"
  group: "2rem"
  large: "2.5rem"
  section-gap: "3rem"
  section: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: ".85rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-ghost:
    backgroundColor: "{colors.glass-control}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: ".5rem .8rem"
  navigation:
    backgroundColor: "{colors.glass-chrome}"
    textColor: "{colors.ink}"
  technology-tag:
    textColor: "{colors.secondary-ink}"
  work-card:
    backgroundColor: "{colors.glass-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: "1.65rem 1.5rem 1.4rem"
  scene-segment:
    backgroundColor: "{colors.glass-control}"
    textColor: "{colors.glass-label}"
    rounded: "{rounded.pill}"
    padding: ".5rem .9rem"
  contact-invitation:
    backgroundColor: "{colors.glass-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.invitation}"
    padding: "2.25rem"
  appearance-select:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: ".45rem .35rem"
---

# Design System: Manas Kumar Portfolio

## Overview

**Creative North Star: "Apple-inspired restraint"**

Apple-inspired restraint gives a personal, portrait-led portfolio its calm canvas. System typography, generous space, cool neutrals, and a single chosen accent frame an original procedural avatar. The avatar makes the introduction personal; real photography and original app icons anchor the evidence below.

Light and dark appearances share the same hierarchy, with blue, violet, and teal choices available in either theme. Translucent chrome, denser reading panels, and compact glass controls preserve context. Stationary accent washes behind work and contact reveal material depth alongside the avatar and secondary software architecture study. Input-driven motion settles to rest and respects accessibility preferences.

**Key Characteristics:**
- System typography with tightly tracked, balanced headings.
- A portrait-inspired avatar paired with real photography and original app icons.
- Switchable themes and accents with locally remembered choices.
- Finite, interruptible motion with static and accessible fallbacks.

## Colors

The existing Apple palette stays authoritative; the frontmatter records its reused primitives and theme variants. Avatar materials and original app-art colors belong to those assets rather than a new interface palette.

### Primary
- **Action Blue:** Filled calls to action with white labels. Dark mode uses the established deeper action blue; hover mixes the current action with black.
- **Link Blue:** Text links, name and role accents, brand punctuation, and active project markers. Dark blue is lifted for the dark canvas.
- **Violet / Teal:** Optional action and link families. Each has its own scene accent, with brighter dark-theme links. Light focus keeps base blue; dark focus follows the selected accent.

### Secondary
- **Scene Blue / Violet / Teal:** User-selected lighting accents for the spatial elements. Selecting an app changes its screen content without replacing the appearance setting.
- **Lavender:** Retained theme tokens for the established feature family; the present app gallery uses neutral surfaces.

### Neutral
- **Cool Paper / Dark Background:** Page canvas beneath glass materials.
- **Surface / Dark Surface:** Career band, app artwork backing, and opaque material fallbacks.
- **Ink / Dark Ink:** Main text and inverse selected controls.
- **Secondary Ink:** Supporting copy, dates, and metadata.
- **Divider:** Card boundaries, career rows, and control outlines.
- **Glass Chrome / Panel / Control:** Theme-specific tinted material fills for navigation, project/contact reading panels, and compact controls. Glass Label supplies stronger supporting text on translucent fills; edge, outline, and highlight tokens define material boundaries. Ambient mixes the selected scene accent at 35% in light mode and 10% in dark mode. The earlier navigation-glass tokens remain legacy palette values; glass-chrome supplies the current header.

Theme initially follows the system, then honors a locally stored choice. Accent defaults to blue and is stored independently. Increased contrast strengthens supporting text and boundaries and makes navigation opaque.

## Typography

**Display Font:** Apple system stack, then BlinkMacSystemFont, Segoe UI, sans-serif.
**Body Font:** The same system stack, with optical sizing enabled.

**Character:** Familiar interface typography keeps the character-led introduction readable. Restrained weight and tight tracking hold large headings together; longer copy has a comfortable line length and rhythm.

### Hierarchy
- **Display:** The frontmatter display role names the hero. Below the mobile breakpoint it uses `clamp(2.8rem, 9vw, 3.6rem)`.
- **Headline:** The frontmatter headline role names sections, with a mobile size of (2.4rem).
- **Title:** The frontmatter title role names app cards, with a mobile size of (1.8rem). Career roles use (1.25rem) and research titles (2rem).
- **Body:** The frontmatter body role establishes reading rhythm. Paragraphs cap at (70ch); about copy uses line height (1.85), and app descriptions (1.75).
- **Label:** Quiet supporting metadata. Dates use tabular numerals. App names precede their category and date metadata.

## Layout

The centered container caps at (1160px), subtracting (9rem) from the viewport on desktop to leave space for the fixed social rail. Below (900px), the rail disappears and the container subtracts (4rem). Below (760px), it subtracts (2.5rem). Main sections use the frontmatter section spacing, tightening to (3.5rem) on mobile.

The desktop introduction places the greeting and name left, a centered avatar, and the mobile-development role right. Its height is `clamp(630px, calc(100svh - 82px), 820px)`. On mobile these become a centered name, a (420px) avatar stage, the role and action, then resume and scroll links.

The about section pairs the real portrait with copy, with copy first on mobile. Career rows align role, date, and description across three columns, then move descriptions below on mobile. Three equal app cards become a single column. The secondary architecture study pairs copy and controls with a (450px) scene, reducing to (420px) on mobile. Research, technology groups, and contact each use purpose-specific two-column grids that stack at the mobile breakpoint. The app-download shelf uses a native disclosure.

## Elevation & Depth

Depth combines procedural geometry, tinted glass, edge highlights, and restrained ambient shadows. The avatar and software architecture study keep their existing spatial materials. Fine-pointer card hover lifts (4px) without changing layout.

Chrome uses `blur(24px) saturate(160%)`, reducing to `blur(18px) saturate(150%)` at (760px). Project cards and the contact invitation use `blur(20px) saturate(140%)`; segmented controls and the scroll cue use `blur(16px) saturate(150%)`. Both standard and WebKit backdrop filters are supplied. Theme/menu buttons use a tinted fill and inset highlight inside the header without stacking another backdrop filter. Primary actions and original app artwork stay solid.

Stationary radial accent washes sit behind work cards and contact. Panel and control shadows, including their light/dark values, are recorded in the sidecar. Every glass panel has an outline, a brighter top edge, and an inset highlight; chrome uses its own smaller structural shadow. Contact invitation corners are (20px), with (2.25rem) padding, tightening to (1.5rem) on mobile.

Reduced transparency and increased contrast replace glass with opaque surfaces, remove filters and shadows, and remove accent washes. Unsupported backdrop-filter uses opaque surface backgrounds. Increased contrast also strengthens supporting text and borders and uses the opaque page canvas for the header. The avatar falls back to the actual portrait; the software study falls back to a CSS device carrying original app branding.

**The Readable Depth Rule.** Use spatial depth to support identity and explain structure while keeping portfolio evidence on stable reading surfaces.

## Shapes

App cards and portraits use gently curved surface corners from the frontmatter. Buttons and segmented controls are pills; email copying uses a small chip shape. The accent selector is a transparent native field with a bottom rule inside the header material. Career and research dividers organize reading without enclosing every passage. The avatar's organic silhouette contrasts with the architecture study's rounded handset and planar layers.

## Components

### Buttons

Refined and immediately responsive. Primary buttons use the current accent and white text, frontmatter padding, and a minimum height of (46px). Fine-pointer hover lifts (2px) and darkens the action color. Transform feedback uses (180ms) with `cubic-bezier(.23,1,.32,1)`; background changes use (160ms ease). Active states scale to (.97) over (80ms ease-out). Theme and menu controls are tinted pills with an outline and inset highlight with a minimum height of (40px). Resume links are plain text in navigation and hero.

Visible focus uses an outline (3px) with offset (5px); canvas focus moves the outline inside its bounds. Reduced motion removes transform feedback and transitions.

### Chips

Technology labels are quiet, noninteractive text at (.75rem), arranged in wrapping rows. They use secondary ink without filled backgrounds or outlined capsules.

### Cards / Containers

App cards use the dense glass panel, material outline and bright top edge, layered shadow, and frontmatter corners. Supporting copy, metadata, technologies, and secondary card actions use Glass Label. The contact invitation shares this material with its own padding and corners. Each contains title, category/date, description, technologies, original app artwork, and actions. Copy padding is in the frontmatter; mobile copy uses (1.5rem). Original logos retain their artwork backing. Card hover uses (250ms) with the shared ease-out curve on fine pointers. App artwork scales to (1.045) over (500ms); button and text-link arrows move (3px, -3px) over (180ms).

### Inputs / Fields

The native accent selector offers Blue, Violet, and Teal. It uses a transparent fill, a material-outline bottom divider, frontmatter padding, and a minimum height of (40px). Its accessible name identifies the setting. Visible focus follows the shared focus treatment.

### Navigation

Sticky navigation uses the chrome material described in Elevation & Depth, an (82px) desktop minimum height, a compact monogram, section links, resume, theme control, and accent selector. The fixed social rail provides GitHub, LinkedIn, and resume links. Current-section links use the chosen accent. Below (760px), navigation uses a (68px) minimum height and an enhanced disclosure with reported expanded state. Mobile links have a minimum height of (44px). Escape returns focus to the menu trigger; navigation and outside clicks close it. Core links remain available without JavaScript. Enhanced labels roll on fine-pointer hover over (250ms), with the duplicate hidden from assistive technology. The header retreats after sustained downward scrolling and returns on upward scrolling, focus, or an open mobile menu, using a (250ms) transform. A (2px) accent reading-progress line tracks native scroll with a direct scale transform.

### Portrait Avatar

The original procedural portrait is an identity illustration rather than a scanned likeness. Fine-pointer movement turns the head and gaze within bounds; Left/Right arrows turn it and Home resets it. A finite scale and pose entrance settles through critically damped springs. There is no continuous idle motion. Reduced motion snaps to targets and disables pointer-follow. At desktop widths of at least (1025px), native scroll carries the avatar from the hero into the About portrait region through translation, shrinking, and a model turn of up to (.55 radians). Reverse scrolling reverses the sequence. Hero copy fades and moves out as the avatar travels. The About portrait stays visible below that breakpoint, with reduced motion, or when loading or WebGL fails or the context is lost; those conditions remove the desktop flight.

### Software Architecture Study

This secondary work-section study starts in Layers view. Device and Layers controls expose state with `aria-pressed`; Reset view restores orientation. Horizontal drag begins only after raycasting the sculpture, preserves pointer capture, and keeps vertical touch scrolling available. Left/Right arrows rotate, Home resets, and fine pointers supply a slight pitch response.

Habibti, NeuroScan, and CropSense controls update branded screen/plate textures, the live summary, and the related project anchor. Card actions select the app and bring the study into view. Original app icons and provenance remain in `assets/logos/SOURCES.md`. Screens are explicitly labeled as illustrative architecture studies. A thin accent underline identifies the selected app.

Both scenes preserve position and velocity when their springs retarget. Rendering stops after settling, suspends offscreen and in hidden tabs, and disposes resources on final page exit. Reduced motion snaps positions to targets. Loading each scene is independent, so failure of one does not prevent the other or the portfolio content from working.

**The Content Independence Rule.** Keep all portfolio evidence and project anchors usable independently of scene initialization.

### Scroll and Entrance Motion

Native scrolling and smooth anchor navigation retain browser behavior. Content is visible by default; IntersectionObserver starts one-time WAAPI reveals without a persistent hidden state. Masked heading words rise over (800ms), staggered by (50ms); grouped content reveals over (700ms), with app cards and skill groups staggered by (70ms). Hero copy enters over (800ms) with (70ms) staggering, and navigation links enter over (700ms) with (50ms) staggering. All reveals use the shared ease-out curve.

The career timeline uses a (1px) accent rail that fills with a direct scale transform; reduced motion shows it filled. Scroll updates are coalesced into one requested animation frame per input or measurement event, with no continuous scroll loop. Theme surfaces transition background and text colors over (250ms ease). Reduced motion makes anchors immediate, disables spatial and hover choreography and CSS transitions, and cancels active WAAPI animations when the preference changes. Final page exit cancels pending frames and animations and disconnects motion observers and listeners.

### Butterfly Cursor

On fine mouse pointers, an accent-colored butterfly follows through a settling spring while a small hotspot stays precisely at the pointer position. Wings flutter only during settling, change to the theme text color over links and controls, and fold while pressed. Native cursors remain on touch devices, with reduced motion or forced colors, and over inputs, editable text, and selects. The butterfly remains visible over both 3D canvases, including during captured-pointer dragging. Keyboard input, blur, pointer leave, cancellation, and hidden tabs hide the butterfly and clear its pressed state. Animation frames stop at rest; final page exit cancels pending frames and removes listeners and the cursor.

### Download Disclosure

The Android app shelf uses native details/summary. Its plus rotates (45deg) when open, over (180ms) with the shared ease-out curve. Reduced motion removes the transition and makes scrolling immediate.

## Do's and Don'ts

### Do:
- **Do** use the system font stack, clear scale, and spacious layout to establish hierarchy.
- **Do** preserve theme and accent choices and reduced-motion, reduced-transparency, and increased-contrast behavior.
- **Do** keep visible keyboard focus, arrow-key rotation, and immediate press feedback.
- **Do** identify the software screens as illustrative and retain real portrait and app identity assets.

### Don't:
- **Don't** present invented imagery as application screenshots.
- **Don't** make portfolio content or project links depend on WebGL.
- **Don't** repeat the finite scene entrance on scroll or add indefinite idle movement.
- **Don't** introduce hover-only interaction on touch devices.

The hero photo fallback starts hidden while the avatar initializes, and appears only on WebGL/module failure or context loss; a noscript portrait supports visitors without JavaScript. This prevents a portrait flash on refresh.

The page uses a native Apple-inspired scrollbar:20px track with a12px rounded thumb and56px minimum grip in Chromium/WebKit, with neutral light/dark hover and active colors. Firefox keeps its native auto-width scrollbar with theme colors. Scrolling and dragging remain native.
