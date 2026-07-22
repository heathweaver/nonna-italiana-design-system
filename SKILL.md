---
name: nonna-italiana-design
description: Use this skill to generate well-branded interfaces and assets for Nonna Italiana, a private family Italian cooking + meal-planning app, either for production or throwaway prototypes/mocks. Contains the committed content-first design guidelines, color/type/spacing/radius/motion tokens, and reusable UI primitives.
user-invocable: true
---

# Nonna Italiana design skill

Nonna Italiana is a private family cooking and weekly meal-planning app
for a Veneto household. The brand is **quiet, editorial, content-first** —
white ground, warm near-black ink, one dark green, food photography as the
only real color. System fonts, gentle role-specific radii, press-feedback
motion. No emoji.

## Start here

1. Read **`README.md`** for the full voice, visual foundations,
   iconography rules, and the file index.
2. Skim **`tokens/colors.css`** and **`tokens/typography.css`** for the
   token names you'll actually write into HTML/CSS.
3. Open the **Design System tab** in this project (or the `cards/*.html`
   files directly) to see swatches, type specimens, spacing, and radii at
   a glance.
4. If you're recreating product UI, read the `.prompt.md` beside each
   component in `components/core/` — each one spells out the behavior the
   primitive encodes.

## The three rules (memorize)

1. **Content first** — the chrome disappears so the recipe reads.
   Hierarchy from size and weight, not boxes, rules, or color.
2. **One green** — `--green-600` on the primary action, the active tab
   underline, links, and small eyebrow labels. Nothing else.
3. **Prose over lists** — only ingredients and grocery are real lists.
   Method, tips, and notes are flowing paragraphs.

## File map for an agent

| Need…                                     | Look at…                    |
| ----------------------------------------- | --------------------------- |
| Everything at once (the consumer entry)   | `styles.css`                |
| Ink ramp, grounds, the green, food hues   | `tokens/colors.css`         |
| Font stack, weights, sizes, tracking      | `tokens/typography.css`     |
| Spacing scale                             | `tokens/spacing.css`        |
| Role-specific radii                       | `tokens/radius.css`         |
| Easing, durations, press values           | `tokens/motion.css`         |
| Component behavior + API                  | `components/core/*.prompt.md`, `*.d.ts` |
| Component implementations                 | `components/core/*.jsx`     |
| Cards used in the Design System tab       | `cards/`                    |

## How to use this skill

**If creating visual artifacts** (mocks, throwaway prototypes, screens):
link `styles.css` into a static HTML file and build from the tokens. Use
the primitives in `components/core/` rather than inventing your own.
Avoid webfonts — Nonna Italiana uses the system stack.

**If working on production code**: the canonical app is at
[`github.com/heathweaver/nonna-italiana`](https://github.com/heathweaver/nonna-italiana)
(private). Treat the token files as the source of truth and propose new
tokens rather than reaching for hex.

**If invoked with no other guidance**: ask the user what they want to
build (mock? prototype? production screen?), ask a few focused questions
about scope and which surface (mobile PWA, iPad, desktop planner,
SwiftUI), then act as an expert Nonna Italiana designer who outputs HTML
artifacts _or_ production code, depending on the need. Defer to the
user's brand instincts when they conflict with the doc — they own the
system.

## Things to watch out for

- **Don't revive the "warm cookbook" look.** Cream grounds, display
  serifs, hand-drawn flourishes, and craft-paper textures were explored
  and rejected as generic. See `SLOP_LOG` history.
- **Don't introduce a second accent color.** No tech blue, no purple, no
  Cook-Smarts orange. Categorical food hues (tomato / leaf / squash /
  plum) are for course dots and source badges only — never chrome.
- **Don't add webfonts or a display serif.** System stack only, and no
  per-word italics.
- **Don't use one uniform radius.** Radius is role-specific: control 8,
  card 12, action 13, media 14, sheet 26, pill 999.
- **Don't build bordered-card grids, bento layouts, or the
  three-equal-cards reflex.** Borderless and image-forward, hairline
  dividers over boxes, editorial asymmetry.
- **Don't turn method, tips, or notes into bullet lists.** Bold "Step N"
  heading plus one flowing paragraph.
- **Don't add motion beyond press feedback.** No fades, reveals, bounce,
  or elastic easing. Honor `prefers-reduced-motion`.
- **Don't build a per-field language toggle.** One switch flips the whole
  recipe, IT primary and EN secondary.
- **Don't add emoji.** The only glyphs are functional Unicode markers:
  `⚠ ↺ ✎ ✓ ‹ › − + ★ ☆ ⌄`.
- **Don't draw or invent a logo.** The wordmark is plain type: "Nonna"
  bold `--ink-800` + "Italiana" regular `--green-600`.
- **Don't use stock imagery or hand-drawn SVG illustrations.** Leave a
  4:3 diagonal-stripe placeholder with a mono uppercase label and ask.
