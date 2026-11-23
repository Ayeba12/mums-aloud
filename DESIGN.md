---
version: alpha
name: Mums Aloud
description: Design system for mumsaloud.com, the Next.js and Tailwind CSS v4 front end. Companion to the brand guidelines (output/design-system/brand-guidelines.md, v0.8).
colors:
  surface: "#fff8fb"
  surface-tinted: "#fbe9f2"
  surface-card: "#f1f1f4"
  surface-dark: "#8b0e42"
  ink: "#17171c"
  text: "#2d2d39"
  text-secondary: "#444455"
  action: "#8b0e42"
  action-hover: "#5d092c"
  action-pressed: "#2e0516"
  on-action: "#f1f1f4"
  accent: "#f4c871"
  on-accent: "#17171c"
  accent-soft: "#fbedd0"
  border-control: "#71718e"
  border-decoration: "#e3e3e8"
  error: "#5d092c"
  focus: "#17171c"
typography:
  body:
    fontFamily: Urbanist
    fontSize: 1rem
    lineHeight: 1.5rem
    fontWeight: 400
  heading:
    fontFamily: Libre Caslon Text
    fontWeight: 400
  display:
    fontFamily: Libre Caslon Text
    fontSize: clamp(3rem, 2.35714rem + 3.21429vw, 5.25rem)
    lineHeight: clamp(3.5rem, 2.85714rem + 3.21429vw, 5.75rem)
    fontWeight: 400
    letterSpacing: -0.015em
  h1:
    fontFamily: Libre Caslon Text
    fontSize: clamp(2.5rem, 2.07143rem + 2.14286vw, 4rem)
    lineHeight: clamp(3rem, 2.57143rem + 2.14286vw, 4.5rem)
    fontWeight: 400
    letterSpacing: -0.01em
  h2:
    fontFamily: Libre Caslon Text
    fontSize: clamp(2rem, 1.71429rem + 1.42857vw, 3rem)
    lineHeight: clamp(2.5rem, 2.21429rem + 1.42857vw, 3.5rem)
    fontWeight: 400
  h3:
    fontFamily: Libre Caslon Text
    fontSize: clamp(1.5rem, 1.28571rem + 1.07143vw, 2.25rem)
    lineHeight: clamp(2rem, 1.78571rem + 1.07143vw, 2.75rem)
    fontWeight: 400
  h4:
    fontFamily: Libre Caslon Text
    fontSize: clamp(1.25rem, 1.10714rem + 0.714286vw, 1.75rem)
    lineHeight: clamp(1.75rem, 1.60714rem + 0.714286vw, 2.25rem)
    fontWeight: 400
    use: content cards (offers, pathways, roles, steps, episodes)
  title:
    fontFamily: Urbanist
    fontSize: clamp(1.25rem, 1.17857rem + 0.357143vw, 1.5rem)
    lineHeight: clamp(1.75rem, 1.67857rem + 0.357143vw, 2rem)
    fontWeight: 600
    use: utility tiles (routes, profiles, resource links, form panels, accordion items)
  reading:
    fontFamily: Urbanist
    fontSize: clamp(1.0625rem, 1.04464rem + 0.0892857vw, 1.125rem)
    lineHeight: 1.75rem
    fontWeight: 400
    use: long stories and the founder letter, in the 65ch column
  lead:
    fontFamily: Urbanist
    fontSize: 1.25rem
    lineHeight: clamp(1.75rem, 1.67857rem + 0.357143vw, 2rem)
    fontWeight: 400
  caption:
    fontFamily: Urbanist
    fontSize: 0.875rem
    lineHeight: 1.25rem
    fontWeight: 400
  label:
    fontFamily: Urbanist
    fontSize: 1rem
    lineHeight: 1.5
    fontWeight: 700
  tag:
    fontFamily: Urbanist
    fontSize: 0.875rem
    lineHeight: 1.25rem
    fontWeight: 600
    letterSpacing: 0.08em
rounded:
  control: 0.5rem
  card: 1rem
  panel: 1.5rem
  pill: 9999px
spacing:
  base: 0.25rem
  gutter-sm: 1rem
  gutter-md: 1.5rem
  gutter-lg: 2rem
  frame-sm: 0.5rem
  frame-md: 1rem
  section-sm: 3rem
  section-md: 4rem
  section-lg: 6rem
  content-max: 90rem
  reading-max: 65ch
  form-max: 40rem
components:
  button:
    rounded: "{rounded.pill}"
    minHeight: 3rem
    paddingX: 1.5rem
    typography: "{typography.label}"
  button-large:
    minHeight: 3.5rem
  arrow-circle:
    size: 2rem
    background: "{colors.accent}"
    foreground: "{colors.on-accent}"
  tag:
    rounded: "{rounded.pill}"
    minHeight: 2rem
    background: "{colors.surface-card}"
    typography: "{typography.tag}"
  input:
    rounded: "{rounded.control}"
    minHeight: 3rem
    border: "{colors.border-control}"
  card:
    rounded: "{rounded.card}"
    padding: 1.5rem
    background: "{colors.surface-card}"
  panel:
    rounded: "{rounded.panel}"
  icon-chip:
    size: 3rem
    rounded: "{rounded.pill}"
    background: "{colors.accent-soft}"
    foreground: "{colors.ink}"
---

## Overview

Mums Aloud is a community for Black mothers in the UK. The site's job is to make a mother feel seen within seconds and lead her to join Mama's Escape. The visual direction is editorial and warm: Libre Caslon Text headings with one italic accent phrase, Urbanist for everything else, a near-white pink canvas, berry for every action, and a single gold accent that sits next to the action. Composition follows the People Work "Home C" reference: a floating pill header, a full-frame photo hero with centred copy, alternating photo-and-copy splits, one dark panel, a ruled or carded statistics row, and a centred closing invitation, all inside an 8px/16px page frame.

## Colors

Berry (`action`) is the only colour for links, primary buttons and pressed states. Marigold (`accent`) appears only in small shapes next to an action: the arrow circle inside a button, the accent button, icon chips and one highlighted phrase per statement. Never use marigold as a section background or as body text on the canvas; `#8e620b` (marigold 700) is 5.14:1 and fails the 7:1 text floor.

The canvas is `surface`; alternate sections use `surface-tinted` or `surface-card`, never pure white (the former `surface-warm` was retired on 26 Oct 2026: it was indistinguishable from the tint). Text over photos and scrims is `on-photo`; photo gradients fade to `scrim` (black 950) or `scrim-berry` (berry 900); marigold controls hover to `accent-hover`. One dark panel per page uses `surface-dark` (berry 700) with `on-action` text, marigold 100 (`accent-soft`) for links, and marigold 300 (`accent`) only for italic accent words at heading size. On the dark panel, tags use berry 800, cards use berry 800, and captions use black 100 (7.3:1) so they read quieter than the body.

Routine text must measure 7:1 against its background; large text (24px regular or 18.67px bold and above) must measure 4.5:1. Text over a photo sits on a scrim and the rendered pixels are measured before approval.

## Typography

Headings H1 to H3 use `heading`; H4 and below use `h4` (Urbanist bold) so interface headings stay distinct from editorial ones. Every section heading carries one italic accent phrase (an `em`), and no more. Every size and line-height is a multiple of 4px at 320px and 1440px (Perfect Fourth on desktop: 16, 20, 28, 36, 48, 64, 84; restrained on small screens); body stays 16px. Letter-spacing tightens only on `display` and `h1`; H2 and below use normal tracking. Reading copy is capped at `reading-max`; headings at 22ch; section intros at 46ch.

`tag` is uppercase and used once per section, directly above the heading. `label` is for buttons, form labels and navigation.

## Layout

The page frame is `frame-sm` on small screens and `frame-md` from 768px; the header, hero, dark panels and footer sit inside it so rounded corners never touch the viewport. Content inside a frame still aligns to the page gutters (`gutter-sm`, `gutter-md`, `gutter-lg`) and the `content-max` container.

The grid is 4 columns under 768px, 8 to 1024px, 12 above, with gaps equal to the gutters. Splits put copy in 5 or 6 columns and the image in 5 or 6, with one empty column between them; the image side alternates from one split to the next.

Vertical rhythm uses `section-sm`, `section-md` and `section-lg` between sections. Inside a section the opening block is fixed: tag, 8px, heading, 16px, intro, 24px, action, then 48px to the section's content. Spacing is stepped on the 4px base (8px for layout, 4px for detail); only typography is fluid.

The hero is a full-frame photo pulled up under the sticky pill header, copy centred in this order: display heading, lead, two pill buttons (inverse with the arrow circle, then inverse outline). Inner-page heroes use the same frame at a shorter height with copy bottom-left.

## Elevation & Depth

Borders carry separation; shadows do not. The only shadow is `0 1px 2px rgb(23 23 28 / 0.06), 0 4px 12px rgb(23 23 28 / 0.06)`, used on the floating header and open menus. Cards use a 1px `border-decoration` border, not a shadow.

## Shapes

Buttons, navigation items, tags and icon chips are pills. Inputs use `control`. Cards and images inside a grid use `card`. Full-width frames, dark panels and the hero use `panel`. Circles are reserved for avatars, icon chips and the arrow circle.

## Components

Primary button: berry background, `on-action` text, 48px minimum height, 56px for the large size. The arrow circle (32px, 40px in the large size) sits inside the pill 8px from its right edge and is decorative; the label must make sense alone. Secondary button: transparent with a 2px berry border. Inverse and inverse-outline variants exist for photos and the dark panel; the accent button is used at most once per screen. Disabled buttons keep readable text (black 700 on black 100 with a black 500 border).

Header: a 64px pill, inset by the page frame, sticky at 8px/16px from the top. Groups open on click, never hover; Escape closes and returns focus. Under 1024px the menu is a disclosure listing every destination in labelled groups.

Cards: `card` radius, 24px padding, icon chip top-left, serif H3 title, one-sentence summary, arrow circle bottom-right. The whole card is the link; nothing else inside is interactive.

Tags: solid pill, no border, caption size, uppercase, one per section.

Forms: visible labels, 48px fields, 2px `border-control` border, `control` radius, error text in `error` with an icon, values preserved on failure.

## Do's and Don'ts

- Do keep one italic accent phrase per heading and one tag per section.
- Do put every piece of text on an opaque surface or a measured scrim.
- Do alternate image side between consecutive split sections.
- Don't use pure white; use `surface` or `surface-card`.
- Don't use marigold as a background or as text on the canvas.
- Don't open menus on hover, auto-advance carousels, or animate under reduced motion.
- Don't present stock photography as members, or attach quotes to it.
- Don't show a join button whose destination is closed or unset.

- **Header menus.** The pill header is a three-column grid (equal outer tracks) so the menu is centred. Each group opens a mega menu the width of the pill (`rounded-panel`, `p-6`, `shadow-raised`): a photo card with a serif italic caption and an `inverse-outline` pill, or icon rows, beside labelled link columns and a faint footer line. Hover (mouse) or click opens it; Escape, outside click or focus leaving closes it; the page softens behind it. Below `lg` the bar is the reference's phone bar: a `surface-tinted` circle menu button on the left (`ink` with a light X while open), the logo in the centre, the join pill on the right ("Join us" under `sm`). The menu is a card under the bar (`rounded-card`, `rounded-panel` from `md`, `shadow-raised`) that rises 8px and fades in over 300ms while the page dims and blurs behind it (`scrim/30`, blur 12px) and holds still; plain items are 48px pill rows, groups are single-open accordion rows (caret turns, height animates over 200ms) holding the same icon rows, link columns and photo card as their mega menu; the promo card and the footer line close the menu. A tap on the backdrop, Escape or any link closes it; it scrolls inside itself when taller than the screen.
- **Cookie notice.** A `surface-dark` bar the full width of the screen (`sticky bottom-0`, the last thing in the body, so it rides the foot of the viewport and settles under the footer at the page's end rather than covering it): the one-line truth (no tracking or advertising cookies; one setting kept so the notice stays closed), a Cookie policy link and an `inverse` 48px "Got it" pill, copy left and actions right from `md`, stacked on phones. Rendered only on the client (the closed state is the visitor's, in localStorage under `mumsaloud:cookie-notice`), rising 16px and fading in over 300ms, no motion under reduced motion. Nothing else is stored in a browser; the cookie policy says so.
- **Partner tiles.** Each partner's logo on a tile at a shared height (40/48px, 56/64px for square-ish marks, the name as alt text; the name in type where no logo is held). On the homepage they fill a grid of `surface-card` tiles. On the Partnership page's berry panel they run as a `CardMarquee` inside the panel (its two ends softened by a 48/96px mask with `fade`, 35px a second, paused under the mouse and off screen, a still scrollable row under reduced motion) in fixed 12/15rem slots with no fill, every logo turned the panel's black 50 ink by CSS (`brightness-0 invert-95`), the single-colour strip of a dark ground; a lozenge mark that cannot be flattened (the NHS) brings its own `onDark` file with the letters cut out.
- **Statement over a card row.** The reference's section (Home C, "We help teams regain focus"): `Statement` at `size="h3"` with the marigold highlight, then 64/96px below it a `CardMarquee` of cards (16rem by 20rem on phones, 29rem by 22rem from `md`; `rounded-card` then `rounded-panel`; chip, serif title, the text at the foot) drifting left at 35px a second in a seamless loop, run out to the section's edges. It pauses under the mouse and while off screen; under reduced motion it is a still row you can scroll sideways. A `Reveal` wrapper plays the entrance once as the section reaches 88% of the screen, in the shared motion language (see **Motion**): heading lines rise from behind their own clip one after another, the row rises 16px and fades in 0.2s later. Used by the Mum's Council's five roles.
- **Mission and vision panel (About).** The page's berry panel: tag, serif heading, the mission as two lead-size paragraphs and one `inverse` arrow pill on the left; on the right a photo card (`rounded-card`, 1px outline, 4:5 on phones and desktop, 4:3 on tablets) with the vision as a caption card pressed 12/16px inside its foot (`scrim-berry/90`, blurred, `rounded-control`, tag, serif `text-h4` to `text-h3` in `on-photo`). The heading's lines and the photo enter with `Reveal`.
- **Profile bios.** A profile with a biography shows a quiet "Read bio" arrow button under the role; it opens `BioDialog`, a native `<dialog>` in the newsletter dialog's clothes (portrait left from `md`, above on phones; tag, serif name, role, reading-size paragraphs in a 65ch measure, Close pill), entering with the same 8px rise and fade. Used by the Mum's Council.
- **Voices slider.** The story panel's portraits are the reference's testimonial slider (`VoicesSlider`): 2:3 cards `clamp(11rem, 48vw, 21.75rem)` wide, 12px apart (16px from `md`), snapping to the centre. The centre card is full colour; the rest fade by their distance from the centre (`--t` 0 to 1: opacity 1 to 0.4, scale 1 to 0.96, saturation 1 to 0.32), so the fade follows the movement. The row advances every 3s, loops seamlessly (three copies, an invisible jump), and holds while hovered, focused, paused, off screen or under reduced motion. Centred below: marigold Previous and Next arrows, an outline Pause/Play circle, the "n / N" counter. Photos stay decorative until consented quotes exist.
- **Page header (no photo).** `PageHeader`: the tint starts at the top of the page behind the floating bar and fades into the canvas by the header's end (`min(44rem, 100%)`), never a hard edge. Tag, serif italic title, intro, optional extra line, pills and a quiet note, centred; a page's first cards can sit on the fading tint as children. Photo pages keep `PageHero`.
- **Share cards.** Every page has its own link preview (Open Graph, reused by X) at 1200x630, in one layout: the soft pink tint fading to the canvas, the logo, a Tag pill, the page's own heading in Libre Caslon with its italic accent, one Urbanist line, the berry pill with the marigold arrow circle and the domain on the left; on the right a photo in the 24px `panel` radius with the 1px line, a grid of real portraits (team, council), or, for pages without a photo, a berry panel with the pledge ("Say it out loud. *You are allowed.*" in marigold) under a large marigold quote mark. Fixed pages: `src/content/share-cards.json` rendered by `npm run share-cards`. Stories, posts and articles: `lib/og/post-card.tsx` draws the title, excerpt and feature photo (a community photo when the post has none) and caches it with the post. Every card is a JPEG under 300 KB, so WhatsApp shows it.
- **Transactional emails.** `lib/email/template.ts` carries the system into the inbox with tables and inline styles only: a 600px column on the canvas, the logo, a photo in the `card` radius with the 1px line, the tag pill, a serif heading with one italic accent, Urbanist body copy (Georgia and Arial stand in where web fonts are blocked), a `card` block of labelled details, pill buttons (berry with the marigold arrow circle; a berry outline for the secondary) and a quiet footer with the contact lines, the social links and why the person is receiving it. Every typed value is escaped. Nothing may depend on the head's media query, since Gmail (for some accounts), Outlook.com and many phone apps drop it: the column is `width:100%;max-width:600px` (a fixed 600px table only inside Outlook's `<!--[if mso]>` comment), buttons are table cells carrying their colour (`bgcolor`) around a padded link, 48px tall, set as inline blocks that drop below one another when there is no room, and side-by-side content (the magazine cards) is two inline blocks that stack on their own; the media query only adds full-width buttons on phones that honour it. The volunteer form's emails live in `lib/email/volunteer.ts`, the Contact and Partnership forms' in `lib/email/contact.ts`, the newsletter welcome in `lib/email/newsletter.ts`; previews at `/style-guide/emails/<name>/`.
- **Motion.** One language for the whole site, set in `components/motion/motion.ts` (values) and `ease.ts` (the curve, the theme's `ease-standard`, 0.2 0 0 1, shared by CSS and GSAP); transform and opacity only, so nothing shifts the layout. *Arrival:* the opening copy of every page (`PageHeader`, `PageHero`, `SplitHero`, the homepage hero, the founder and Work With Bokun heroes, post and policy headers) is marked `data-enter` and rises 16px as it fades in over 0.8s, a step of 80ms apart (`[--enter-step:n]`), with CSS alone, so it never waits for hydration and plays without JavaScript. *Scroll:* `ScrollReveals`, mounted once in the root layout, reads marks inside `main`: `data-reveal="lines"` (an h2's lines rise from behind their own clip, 0.9s, 80ms apart; `SectionHeading` and `Statement` mark their h2 by default and fade their copy and action after it, `reveal={false}` keeps one still), `data-reveal="fade"` (a block rises 16px and fades in, 0.8s), `data-reveal="stagger"` (a grid's or list's children do the same in turn, row by row as they arrive; every `Carousel` row is one) and `data-reveal="parallax"` (a photo whose direct parent clips with `overflow-hidden`, so it can never spill onto the next section, enlarged 1.12, drifts 5% each way while the frame crosses the screen, smoothed over 0.6s; never on a photo with a hover zoom or above the fold). Things reveal when their top crosses 88% of the screen (clamped, so the last blocks of a page still reach it); whatever arrives together plays in page order, 80ms apart, the last no more than 0.48s late. Only what is still below that line when the page settles is held back, so the first screen never blinks; held-back blocks keep their place and stay focusable (opacity, not visibility), a jump past them (anchor, restored scroll) still shows them, print shows everything, and each reveal hands the element back to its own CSS when it ends. Reading text (post bodies, policy sections, the founder letter) moves at most once as a block, never line by line. In-page anchors glide (`scroll-behavior: smooth`); `data-scroll-behavior="smooth"` on the root lets Next open each new page at its top at once. No smooth-scroll library: ScrollSmoother would break the sticky header, the cookie bar and the sticky process index, and wheel-smoothing libraries take scrolling away from the browser. *Reduced motion:* no arrival, no reveals, no parallax, no glide; every block simply shows (the marquees and the voices slider already stand still). `Reveal` and `ProcessSteps` keep their own cues (marked `data-reveal-scope`) with the same values.
- **Newsletter.** One dialog (`NewsletterDialog`, native `<dialog>`) opens from any link to `#newsletter`; the footer's email pill is the no-script landing. Panel `rounded-panel` on `surface`, photo column from `md`, Tag + serif heading + intro + two fields + arrow pill + consent caption; enters and leaves with an 8px rise and fade over 200ms `ease-standard`, backdrop `black-950/40` blurred; the page behind holds still.
