---
name: flowdeck-design
description: Use this skill to generate well-branded interfaces and assets for Flowdeck, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Flowdeck is a priority-focused Kanban web app for solopreneurs — its signature is the single "NOW" focus task per board.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (`tokens/`, `components/`, `ui_kits/`, `guidelines/`, `assets/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Flowdeck essentials
- **Typeface**: Pretendard (in `assets/fonts/`, 9 weights). Display/Heading ExtraBold/Bold with negative tracking; body Regular 1.65.
- **Color**: Indigo base (`#4F46E5` primary). **Focus-red `#FF5D3B` is reserved** for the single NOW task per board (and destructive deletes) — never general accents.
- **Voice (Korean)**: calm, decisive "동료". Short, verb-first, number-clear. No emoji, no exclamation spam, no hype.
- **Signature pattern**: one NOW task per board gets a Focus border + "NOW" badge + glow; non-NOW cards in the column dim to `opacity:.5`.
- **Icons**: Lucide (CDN). Restraint glyphs `◉ ● ✓ ✎`. No emoji.

Load: link `styles.css`, then `<script src="_ds_bundle.js">`, then `const { Button, TaskCard, NowToggle, PriorityLabel, Modal, ... } = window.FlowdeckDesignSystem_42881e`.
