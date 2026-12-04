---
name: Wynback
description: Sell again to customers who've bought from you. Marketing landing page for UK independent car dealers.
colors:
  ink: "#0B1A26"
  ink-2: "#41505D"
  line: "#E2E7E5"
  wash: "#F4F7F5"
  paper: "#FFFFFF"
  green: "#0E6B4F"
  green-hover: "#0A5A42"
  green-tint: "#E6F2EC"
  step-panel: "#E8EDEA"
  selection: "#D5DDE3"
  amber: "#F4B740"
  amber-deep: "#8A5C00"
  placeholder-dash: "#A9B4BC"
  ink-panel-text: "#C3CDD3"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body-lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  display-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display-md:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display-band:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  display-band-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  figure-band-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  figure-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title-lg:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  wordmark:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  caption:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  badge:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.025em"
rounded:
  mark: "6px"
  button: "10px"
  inset: "12px"
  card: "16px"
  backdrop: "28px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  container: "1160px"
  grid-gap: "24px"
  card-pad: "28px"
  card-pad-lg: "40px"
  section: "80px"
  section-lg: "112px"
  section-tight: "64px"
  section-tight-lg: "80px"
  section-open: "96px"
  section-open-lg: "144px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
    height: "48px"
  button-light-hover:
    backgroundColor: "{colors.green-tint}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
    height: "48px"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.ink}"
  chip-count:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  badge-reply:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  placeholder:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.inset}"
    padding: "20px"
  cta-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Wynback

> **Scope.** This system covers the public marketing landing page only (route `/`, `src/routes/index.tsx`). Its tokens are page-scoped: a `tokens` object of `--wb-*` CSS variables applied on the page's root element, with Hanken Grotesk loaded in that route's head. The logged-in app (dashboard and the rest) still runs on its older theme in `src/styles.css` (purple primary, Manrope and Fraunces). That theme is out of scope and unchanged here. Do not mix the two: landing work uses `--wb-*` and Hanken Grotesk; app work uses `src/styles.css` until it is deliberately migrated.

## Overview

**Creative North Star: "The Category Standard, Played Straight"**

The previous purple editorial look is retired. In its place is the B2B SaaS marketing standard executed at full craft, with Stripe and Intercom as the bar: a white ground, a faint green-grey wash on alternating sections, deep ink type, one confident green for actions, and the product itself shown as crafted HTML UI rather than illustration. Nothing is decorative for its own sake; the persuasion comes from clarity, a real-looking product, and generous, even spacing.

Density is relaxed. Sections breathe (80px to 112px vertical), copy runs in measured columns (44 to 60 characters), and every block has one job. The page reads equally well on a phone between customers: single column, CTA first, a sticky action bar once the visitor scrolls past the hero.

Colour is semantic, not ornamental. Green says "do this" and means nothing else; amber says "a customer replied" and appears nowhere else. Anything not yet real (testimonials, results, logos, plan details) is shown as a neutral dashed placeholder, never faked.

**Key Characteristics:**
- White ground, wash (#F4F7F5) alternate sections, one ink (#0B1A26) closing band.
- Hanken Grotesk throughout, semibold display with tight negative tracking.
- One action colour (green); one reserved signal colour (amber, replies only).
- Product shown as labelled example HTML UI with soft, ink-tinted shadows.
- Two authored motions, both about a customer coming back: the reply card arriving in the hero, and the email sequence playing once in How it works.
- No small label above a heading. Headings carry their own weight.
- Tabular numerals across the page.

## Colors

A restrained light palette: ink and grey-green neutrals carry almost everything, with green and amber each holding exactly one meaning.

### Primary
- **Wynback Green** (#0E6B4F): the action colour. Primary buttons, the "Approve" control in the mock, the slider thumb ring and track, focus rings (`--primary` and `--ring` are re-pointed to it on this page), and text links. Nothing that cannot be clicked or dragged is green; the one exception is the "Approve" button drawn inside the example product UI, because it depicts an action.
- **Deep Green** (#0A5A42): hover state of green buttons and links only.
- **Green Tint** (#E6F2EC): the hover fill of the Light button on the ink band, and nowhere else.
- **Step Panel** (#E8EDEA): the neutral inset behind each How it works visual, one step darker than Wash.
- **Selection** (#D5DDE3): text selection highlight.

### Secondary
- **Reply Amber** (#F4B740): customer replies only. The "Interested" and "Reply" badges, always with ink text.
- **Deep Amber** (#8A5C00): the legible amber for icons on white (the reply arrow in the hero reply card), where Reply Amber would fail contrast.

### Neutral
- **Ink** (#0B1A26): headings, primary text, the final CTA band background.
- **Slate Ink** (#41505D): body copy, leads, secondary labels, nav links at rest.
- **Hairline** (#E2E7E5): borders, dividers, card outlines, the header's bottom rule.
- **Wash** (#F4F7F5): alternate section grounds, the hero mock backdrop, the email preview panel, avatar circles, the "Every plan includes" panel.
- **Paper** (#FFFFFF): page ground, cards, buttons on ink.
- **Placeholder Dash** (#A9B4BC): the dashed border of placeholder boxes, and nothing else.
- **Ink Panel Text** (#C3CDD3): supporting copy on the ink CTA band.

A `--wb-amber-tint` (#FDF3DC) variable is declared in the page tokens but not used by any shipped element; it is not part of the recorded palette.

### Named Rules
**The Green Means Go Rule.** Green is for actions only: buttons, links, sliders and focus rings. Headlines, ticks, step numbers, status labels, chips and selected rows stay in ink and neutrals. The one exception is the logo itself (see Brand Mark), which keeps its own green arc and amber dot exactly as drawn. Never use green for a warning, a decorative fill, emphasis in text, or a large background field.

**The Amber Is Earned Rule.** Amber appears only where a customer has replied. If nothing in the element represents a reply, it is not amber.

**The Honest Placeholder Rule.** Unconfirmed content is a white box with a 2px dashed Placeholder Dash border and a bold "Placeholder:" lead-in. Placeholders are neutral: no green, no amber, no tint.

## Typography

**Display Font:** Hanken Grotesk (with ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Hanken Grotesk (same stack)

**Character:** One grotesk family doing every job. Display sizes are semibold with tight negative tracking for a crisp, product-company voice; body stays regular weight at a relaxed line height for easy reading on a phone. Numerals are tabular page-wide so prices and counts sit cleanly.

### Hierarchy
- **Display** (600, 2.6rem mobile, 3.6rem at 640px, 4.1rem at 1024px, line-height 1.04, -0.035em): the hero headline only, `text-wrap: balance`. Large figures (the counter total at 3.5rem to 4.5rem, prices at 3rem) share its weight and tracking.
- **Headline** (600, 2rem mobile, 2.75rem from 640px, line-height 1.1, -0.03em): section headings, balanced, often capped at 20 to 22ch.
- **Title** (600, 1.25rem, -0.02em): step and card headings. The Outcomes lead item steps up to 1.75rem at -0.025em; list item titles run 1.125rem at -0.015em.
- **Body Lead** (400, 1.125rem to 1.25rem, line-height 1.625, Slate Ink): section leads and hero subhead, max 44 to 60ch.
- **Body** (400, 1rem, line-height 1.625, Slate Ink): step copy, FAQ answers, list descriptions. Small copy in the product mock runs 13px to 14px.
- **Label** (500, 15px): nav links, slider labels, reassurance lines. Buttons use 15px at 600.
- **Badge** (700, 11px, uppercase, 0.025em tracking): reply status badges only.

### Named Rules
**The One Family Rule.** Hanken Grotesk is the only typeface on the landing page. Hierarchy comes from size, weight (400 / 500 / 600 / 700) and tracking, never from a second family.

**The Tight Top Rule.** The larger the type, the tighter the tracking: -0.035em at display, -0.03em at headline, -0.02em at title, normal at body.

## Layout

A centred container (max 1160px) with 20px side gutters on mobile and 32px from 640px. Section padding follows three steps so the scroll has rhythm instead of one repeated band: **tight** (64px, 80px from 640px) for the quiet counter and proof bands, **base** (80px, 112px) for How it works, Pricing and FAQ, and **open** (96px, 144px) for the two statement sections, Problem and Outcomes. The ink final CTA runs 96px to 128px.

Two-column splits appear from 1024px: hero copy left and mock right (1.05fr / 1fr), counter sliders left and result card right, Outcomes and FAQ with a narrower heading column (0.8 to 0.85fr) against content. The Outcomes heading and its CTA stick (top 112px) while the list scrolls. Three-up grids (steps, pricing) switch on at 768px with 24px to 32px gaps.

Below 768px everything is a single column: copy and CTA come first, the hero mock below, buttons go full width, and a sticky CTA bar slides up from the bottom after 600px of scroll (the footer carries extra bottom padding to clear it). The header is sticky at 64px tall, white at 90% with a backdrop blur and a hairline bottom border; nav collapses to a menu button below 768px.

Section grounds alternate white and wash in this order: white hero, wash counter (with hairline top and bottom), white problem, wash steps, white outcomes, wash proof, white pricing, wash FAQ, ink final CTA, white footer.

## Elevation & Depth

Mostly flat with hairline borders; shadows are reserved for the product mock and the few elements meant to feel like lifted objects. Every shadow is a two-layer ink-tinted pair: a tight 1 to 2px contact shadow plus a soft, negatively spread ambient shadow. There are no hard or offset shadows.

### Shadow Vocabulary
- **Action lift** (`box-shadow: 0 1px 2px rgba(11,26,38,0.12), 0 4px 12px -2px rgba(14,107,79,0.35)`): green primary buttons only, a faint green glow under the action.
- **Product window** (`box-shadow: 0 1px 2px rgba(11,26,38,0.06), 0 24px 48px -16px rgba(11,26,38,0.22)`): the hero product mock.
- **Floating reply** (`box-shadow: 0 2px 4px rgba(11,26,38,0.06), 0 18px 36px -12px rgba(11,26,38,0.28)`): the reply card overlapping the mock, the highest thing on the page.
- **Result card** (`box-shadow: 0 1px 2px rgba(11,26,38,0.06), 0 16px 40px -20px rgba(11,26,38,0.25)`): the counter's total card.

### Named Rules
**The Lifted Product Rule.** Shadows belong to product UI and the primary action. Content cards (pricing, problem, steps) are flat, defined by a hairline or a tint.

## Shapes

Soft, consistent rounding that scales with the element: 6px for the brand mark tile and small inline controls, 10px for buttons, 12px for inset rows, placeholders and the reply card, 16px for cards and panels, 28px for the wash backdrop behind the hero mock, and full pills for chips and badges. Borders are 1px Hairline; the only heavier stroke is the 2px dashed placeholder border and the 2px green slider thumb ring. The problem section uses a 1px gap grid over a Hairline fill to draw internal dividers inside one rounded outline.

## Components

### Buttons
Confident and plain: one label, one trailing arrow that nudges 2px right on hover.
- **Shape:** gently rounded (10px), minimum height 48px (40px in the header).
- **Primary:** Wynback Green with white 15px semibold text, 12px by 20px padding, Action lift shadow. The default for every demo CTA.
- **Hover / Focus:** background shifts to Deep Green over 200ms; focus-visible draws a 2px outline at 2px offset in green (white on ink).
- **Light:** white with ink text, used only on the ink CTA band; hover fills Green Tint.
- **Outline:** white with a Hairline border and ink text, used for the three pricing cards so the page's green stays on the main CTAs; hover darkens the border to Ink.

### Chips and Badges
- **Count chip:** Wash pill with Slate Ink 12px semibold text ("38 to contact"); informational, inside product UI.
- **Reply badge:** Reply Amber pill, ink 11px bold uppercase text ("Interested", "Reply"). Only on reply elements.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Paper on wash sections, Wash or Step Panel for inset panels.
- **Shadow Strategy:** flat with a Hairline border, except product UI and the counter result card (see Elevation).
- **Internal Padding:** 28px, 32px from 640px; the counter card runs 24px to 40px.

### Inputs / Fields
- **Slider:** the shared slider primitive re-pointed at green: green track fill, 24px white thumb with a 2px green ring, label and live value above in 15px medium and 18px semibold.

### Navigation
- **Header:** sticky, 64px, translucent white with blur and a Hairline bottom rule. Logo left (see Brand Mark). Links in 15px medium Slate Ink, darkening to Ink on hover, 32px apart, ending in a compact primary button. Below 768px a 44px menu button opens a stacked list of 16px medium links.
- **Footer:** wordmark, a row of 15px Slate Ink links, and a small copyright line noting the examples are illustrative.

### Brand Mark
The Wynback logo (source files in `public/brand/`): a speedometer gauge, a Wynback Green arc with five green tick dots, an ink needle and hub, and a Reply Amber dot where the needle points, followed by "Wynback" in Hanken Grotesk 600 at -0.03em. On the page the gauge is drawn inline at 36px (the `wynback-mark.svg` geometry) and the name is live text at 20px, so the wordmark always renders in Hanken Grotesk; the SVG's own `<text>` would fall back to Arial when used as an image. Use `wynback-logo-white.svg` / `wynback-mark-white.svg` on ink. The favicon and touch icon are `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png`, declared on the landing route. The logo's green and amber are part of the mark and never license green or amber elsewhere.

### Mini Window
Smaller product UI used in each How it works step, on a 236px Step Panel (desktop): a white 12px window with a softer lift (`0 1px 2px rgba(11,26,38,0.06), 0 12px 28px -14px rgba(11,26,38,0.25)`), a 13px semibold title bar over a Hairline rule, and real-looking content: the imported CSV as a two-column table, one email draft with Edit (outline) and Approve (green) controls, and an inbox where a reply shows "Remaining emails stopped". Labelled "Examples. Customers and emails are illustrative." under the row.

### Placeholder
A white box with a 2px dashed Placeholder Dash border, 12px radius, 20px padding (16px at 13px text inside pricing), Slate Ink 14px text opening with a bold ink "Placeholder:". Used for every piece of proof or detail not yet confirmed.

### Product Mock (signature)
The hero's crafted HTML product UI, captioned "Example. Customers, dealer and emails are illustrative." A white 16px window with Product window shadow sits on a 28px-radius Wash backdrop: a header row with a count chip, a list of customers (initials in Wash circles, the active row on Wash with a Slate Ink "Approved" label), and a Wash email preview signed by the dealer. The Floating reply card overlaps its bottom edge: white, 12px radius, Deep Amber reply icon, Reply Amber badge, and the customer's quote in ink.

**Reply arrival motion:** the page's one authored motion. The reply card enters after a 700ms delay over 900ms on `cubic-bezier(0.16, 1, 0.3, 1)`, from 14px down, 98% scale, 4px blur and transparent to rest. It runs only under `prefers-reduced-motion: no-preference`; otherwise the card simply sits in place. **Counter count-up:** when a slider moves, the counter total eases to its new value over 450ms (quartic ease-out); with reduced motion it jumps straight there, and screen readers hear only the final number through a hidden live region. All other motion is state feedback: 200ms colour transitions, the 2px arrow nudge, and the mobile sticky CTA's 300ms ease-out slide.

### Comparison Panels (problem)
Two panels side by side (stacked on mobile). Left, on Wash with no shadow: "Strangers you pay to reach", three rows on a dashed Placeholder Dash border (icon, channel, "You pay"). Right, white with the Product window shadow: "People who've already bought from you", customers with Ink initials circles and "Heard nothing". The cold side is flat and dashed; the warm side is lifted and solid.

### Email Sequence (How it works)
A Step Panel block under the three steps showing one customer's month: Email 1 and 2 sent (Ink check circles, white cards), the reply (Reply Amber circle, Floating reply shadow, Deep Amber label), and Email 3 not sent (dashed circle and dashed card). A 2px thread joins the circles, across on desktop and down on mobile. **Sequence motion:** plays once when the panel scrolls into view: the thread draws over 1.9s and the four steps arrive at 150, 600, 1150 and 1650ms over 800ms each, from 14px down with 4px blur, on `cubic-bezier(0.16, 1, 0.3, 1)`. It only arms when the panel starts below the fold; with reduced motion, no JavaScript, or the panel already on screen, everything renders in place.

### Time Band
Full-width Ink section between Outcomes and Proof, the page's mid-scroll high point. Headline at display-band, Ink Panel Text support copy, and a comparison of two rows: label, figure-band figure, a 12px bar (Ink Panel Text full width for "by hand", a white sliver on a 10% white track for Wynback), and a muted note. Captioned with the assumption behind the figure.

### Featured Plan
The middle pricing card is Ink with white text, a deep soft shadow, and 20px extra height top and bottom on desktop; its button is the green primary while the others are outline. It carries no "most popular" style label unless that becomes true.

### Final CTA Band
Full-width Ink section with a white headline at headline size, Ink Panel Text support copy, and a Light button.

### Browser Surfaces
The page themes the scrollbar while it is mounted: thin, Placeholder Dash (#A9B4BC) thumb on a Wash track, darkening to Slate Ink on hover. Text selection is Selection (#D5DDE3) with ink text.

## Do's and Don'ts

### Do:
- **Do** scope landing tokens to the page root as `--wb-*` variables and load Hanken Grotesk in the route head; leave `src/styles.css` (the app theme) untouched.
- **Do** make every demo call to action a green primary button (#0E6B4F), except on the ink band (Light) and in pricing cards (Outline).
- **Do** reserve Reply Amber (#F4B740) for customer replies, with ink text, and Deep Amber (#8A5C00) for amber icons on white.
- **Do** show unconfirmed proof and plan details as neutral dashed placeholders (2px dashed #A9B4BC, 12px radius, "Placeholder:" lead-in).
- **Do** show the product as crafted HTML UI with an explicit "Example" caption.
- **Do** keep shadows two-layer and ink-tinted, and only on product UI, the result card and the primary button.
- **Do** guard any entrance motion with `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** bring the app's purple primary, Manrope or Fraunces onto the landing page, or the `--wb-*` palette into the app without a deliberate migration.
- **Don't** use amber for anything that isn't a customer reply: not warnings, highlights, prices or badges for features.
- **Don't** use green for decorative fills or large background fields; its tint (#E6F2EC) appears only as a button hover fill.
- **Don't** fill placeholders with colour, fake testimonials, logos or statistics.
- **Don't** add a second typeface, or hard or offset shadows.
- **Don't** add authored motion beyond the hero reply and the email sequence. Both are about a customer coming back.
- **Don't** put a small label or kicker above a heading.
