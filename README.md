# Nonna Italiana Design System

> A private family cooking and weekly meal-planning app for a Veneto
> household. Recipes come in from Italian cookbooks and magazines, get a
> dual-language IT/EN box, get cooked from a guided step mode, and get
> planned into weeks that generate the grocery list.

This folder is a **design system** — tokens, components, language, and
brand context that an AI designer can read to produce well-branded Nonna
Italiana artifacts (screens, prototypes, mocks) without re-deriving the
rules from scratch.

Built mobile-first as a PWA (iPad too), with a SwiftUI native client
targeted at parity.

**The one directional commitment: content-first restraint.** The chrome
disappears so the recipe reads. White ground, warm near-black ink,
hierarchy from size and weight, one dark-green action, and the food
photography as the only real color. This is a deliberate override of the
earlier "warm cookbook" explorations, which read as generic craft and
were rejected — see `SLOP_LOG` history.

---

## Sources

- **Design brief**: `nonna_italiana_design_brief.md` (Phase 2a — Design
  System). Lives in the parent project, not here.
- **Reference IA** (structure only, not looks): Cook Smarts' Menu ·
  Grocery · Prep tri-tab and prep-ahead split.
- **Built screens this system was extracted from** — attach the parent
  project as code to regenerate UI kits:
  - `Recipe Detail.dc.html` — mobile
  - `Recipe Detail (Garden).dc.html` — mobile, colored
  - `Recipe Detail Desktop.dc.html` — web recipe + family reviews
  - `Website.dc.html` — desktop week planner, IT/EN
  - `Recipe Intake.dc.html` — photo → structured recipe review
- **GitHub repo**: [`heathweaver/nonna-italiana`](https://github.com/heathweaver/nonna-italiana)
  — the app itself (private). The design brief is the source of truth for
  visuals; that repo is the source of truth for behavior.

> **For future designers**: explore the parent project directly to
> recreate screens at higher fidelity, or to find component
> implementations not yet captured here.

---

## Index

| File / Folder             | What it is                                            |
| ------------------------- | ----------------------------------------------------- |
| `README.md`               | This file — start here                                |
| `SKILL.md`                | Agent-skill manifest (cross-compatible w/ Claude Code) |
| `styles.css`              | Global entry point. `@import`s the token files only. **Consumers link this.** |
| `tokens/colors.css`       | Ink ramp, grounds, the one green, categorical food hues, amber flag |
| `tokens/typography.css`   | System font stack, the five weights, size scale, tracking |
| `tokens/spacing.css`      | Spacing scale (2px → up), mapped to what the screens use |
| `tokens/radius.css`       | Role-specific radii (badge 5 → sheet 26 → pill 999)   |
| `tokens/motion.css`       | The one easing, three durations, press-feedback values |
| `cards/`                  | Foundation specimen cards rendered in the Design System tab (Colors, Type, Spacing, Radius) |
| `components/core/`        | Button, Tag, SegmentedToggle, Stepper, Tabs, ChecklistItem — each `.jsx` + `.d.ts` + `.prompt.md` |
| `LICENSE`                 | BSD 3-Clause — covers the code                        |
| `LICENSE-design`          | CC BY-ND 4.0 — covers the visual assets               |

No webfonts ship with this system. Nonna Italiana uses the **system
stack** (`-apple-system`, `"Segoe UI"`, `Helvetica`) for everything. No
display serif, ever.

---

## The three rules (memorize these)

1. **Content first.** The chrome disappears so the recipe reads.
   Hierarchy comes from size and weight, not boxes, rules, or color.
2. **One green.** `--green-600` on the primary action, the active tab
   underline, links, and small eyebrow labels. Nothing else. No tech
   blue, no purple, no Cook-Smarts orange.
3. **Prose over lists.** Only ingredients and grocery are real lists.
   Method, tips, and notes are always flowing paragraphs.

---

## CONTENT FUNDAMENTALS

Copy here is **warm, concise, domestic** — a family kitchen, not a
magazine.

### Voice & tone

- **Second person, light imperative** for steps. "Rest the dough before
  rolling." Never marketing copy.
- **Bilingual, always.** IT is primary and idiomatic (it's a Veneto
  household recipe); EN is a faithful, plain translation. Both are
  prepared and confirmed at intake so neither reads machine-translated.
- **Concise step text.** Typographic discipline, never a wall of words
  mid-recipe. Tips run a few sentences; notes clarify what a dish *is*
  (savory vs sweet pinza, for instance).
- **No emoji.** A single `⚠` / `↺` / `✎` / `✓` glyph is allowed as a
  functional marker — caution flag, regenerate, edit note, check. Never
  decoration.
- **Numbers** use tabular figures so quantities and servings don't shift
  width when they rescale.

### Dual language

IT primary, EN secondary, designed as a pair — EN sits in `--ink-300`
under the IT. One language switch at the top flips the **entire** recipe.
Never a per-field toggle.

### Lists vs prose

Only ingredients and grocery are real lists. Method, tips, and notes are
always prose paragraphs: a bold "Step N" heading plus one flowing
paragraph. Dish context collapses into a quiet expandable; actionable
content stays visible.

---

## VISUAL FOUNDATIONS

### Color

- **White card ground** (`#fff`) on a warm page ground (`#F6F8F1`).
- **Text** is a warm near-black (`--ink-800 #1b1f1a`) running down a grey
  ramp to faint (`#9aa094`).
- **One accent — garden green.** `--green-600 #4B7A3F`, press `#3C6432`,
  tint `#EDF3E4`. Used only on the primary action, the active tab
  underline, links, and small eyebrow labels.
- **Categorical food hues** (tomato / leaf / squash / plum) appear *only*
  as course dots and source badges. Never as chrome.
- **Amber** (`#B98B2E` on `#FBF1DD`) flags low-confidence intake fields.

### Typography

- **System-native stack**: `-apple-system, "Segoe UI", Helvetica`. No
  display serif, no per-word italics.
- **Hierarchy is pure size + weight.** Titles run 3×+ the meta — 44 / 34
  / 29 titles against 12–13 labels.
- **Five weights**: 400 / 500 / 600 / 650 / 700. 650 is the
  section-heading weight.
- **Big titles tighten tracking** (`-0.02…-0.025em`). Labels are
  uppercase with `.06–.09em` tracking.

### Spacing

Content-first layouts lean on whitespace. The scale starts at 2px and
maps to what the built screens actually use. Editorial asymmetry and
generous whitespace over a packed grid.

### Radii — gentle and role-specific

Control 8, card 12, action 13, media 14, sheet 26, pill 999. **Never one
uniform radius on everything** — the radius tells you what kind of thing
you're touching.

### Surface & cards

Borderless and image-forward. The food photo carries the warmth while the
chrome stays quiet. Hairline dividers (`--line-*`) over boxes wherever
possible. **No uniform bordered-card grids, no bento, no
three-equal-cards reflex.**

### Motion

Calm and functional. Real press feedback — a background shift to
`--green-700` or `#f2f2f2` — and nothing else. No panel fades, no
reveals, no bounce or elastic. `prefers-reduced-motion` kills all
transitions. Progress and served values animate width or number only.

### Photography

Food is the art. In-app phone photos are landscape **4:3**. Placeholders
are a subtle diagonal-stripe ground with a mono uppercase label naming
what belongs there. Never hand-drawn SVG illustrations, never stock.

---

## ICONOGRAPHY

Near-iconless by design. The interface leans on type and hairlines.

The few glyphs are Unicode, used functionally: `‹ ›` nav chevrons, `− +`
stepper, `✓` check, `★ ☆` ratings, `⌄ ›` disclosure, `↺` regenerate, `✎`
edit-note, `⚠` caution. No icon font, no SVG icon set, no emoji.

- **Substitution flag** — if a consuming surface genuinely needs a small
  icon set later, substitute a light-stroke CDN set (Lucide, say) and
  flag it. None is bundled here.
- **No logo provided.** Render the wordmark in plain type: "Nonna" bold
  `--ink-800` + "Italiana" regular `--green-600`. Do not draw or invent a
  mark.

---

## How to design with this system

1. Link `styles.css` — it pulls in every token file. Don't reach past it
   into the individual token files unless you need only one layer.
2. Let the photo carry the color. Chrome stays white, ink, and hairlines.
3. Use `--green-600` for the primary action and nothing else. That's the
   whole green policy.
4. Pick the radius by role, not by habit.
5. Write method, tips, and notes as prose. Reserve lists for ingredients
   and grocery.
6. Keep motion to press feedback.
7. Set both languages together — IT then EN, one switch for the whole
   recipe.

When something doesn't fit, add a token and explain why, rather than
inlining a hex.

---

## Intentional additions

`SegmentedToggle`, `Stepper`, `ChecklistItem`, and `Tabs` are named
primitives extracted from the built screens rather than lifted from a
generic component library. They encode this product's specific behaviors:
the whole-recipe language flip, tap-to-rescale servings, qty-beside-name
shopping rows, the tri-tab. No generic Toast / Avatar / Tooltip were
invented — add them only when a real screen needs one.

---

## Caveats

- Component **cards render only once this folder is imported as a Design
  System project**. The `_ds_bundle.js` they load is generated by the
  compiler on import, and the namespace is resolved dynamically in
  `core.card.html`.
- **UI kits are not built here.** Regenerate them inside the Design
  System project with the parent project's `.dc.html` screens attached as
  code, so they recreate the real screens faithfully rather than from
  memory.

---

## License

Dual-licensed, matching the Twiglit design system:

- **Code** (CSS, JS, TS, HTML, config) — BSD 3-Clause. See `LICENSE`.
- **Visual assets** (wordmark, logos, app icons, brand assets,
  photography, screenshots) — CC BY-ND 4.0. See `LICENSE-design`.

Recipe text, translations, and family photographs are private household
material and are not published here.

---

## Status

`v0.1 · July 2026`. Post-approval for the content-first direction, the
closed palette, the one-green policy, and the prose-over-lists rule. The
component set is extracted from five built screens and will grow as more
screens land.
