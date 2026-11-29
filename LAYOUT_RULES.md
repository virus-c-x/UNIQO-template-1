# UNIQO Layout & Responsive System Rules

Every existing and future component, section, card, button, and media asset in this project must strictly adhere to the following layout rules.

## 1. Zero Horizontal Overflow & Viewport Containment
- Root containers (`html`, `body`, `#root`) enforce `width: 100%`, `max-width: 100%`, and `overflow-x: clip`.
- Fixed decorative layers must use `pointer-events-none` and remain strictly contained inside `overflow-hidden` root wrappers.
- Never apply fixed pixel widths wider than `320px` without `w-full` and `max-w-full`.

## 2. CSS Grid & Flexbox Intrinsic Track Safety
- Every Grid and Flex container (`layout-grid`, `layout-flex-wrap`, `LAYOUT_CLASSES.splitGrid`, `LAYOUT_CLASSES.pairGrid`) must enforce `min-width: 0` on direct children (`[&>*]:min-w-0`) so long strings, monospace handles, or media elements never force horizontal expansion.
- Multi-column desktop grids must collapse cleanly to `grid-cols-1` on mobile (`< 640px`), scale smoothly at `sm:` (`640px+`) / `md:` (`768px+`), and expand to `lg:grid-cols-12` (`1024px+`) only where columns balance proportionally.

## 3. Fluid Sizing & Spacing Scale
- Use the standardized spacing tokens from `src/styles/layout-system.css` and `src/layout/layoutSystem.ts`:
  - Max page width: `1100px` (`max-w-[1100px]`)
  - Horizontal gutters: `16px` mobile (`px-4`), `32px` tablet/desktop (`sm:px-8`)
  - Major column/section gap: `16px` (`gap-4`) to `20px` (`lg:gap-5`)
  - Intra-bento card gap: `14px` (`gap-3.5`)
  - Compact element/button gap: `10px` (`gap-2.5`)
- Outer container padding must always be greater than or equal to inner child spacing.

## 4. Button & Control Alignment
- All buttons and link controls must use `inline-flex items-center justify-center` (or `justify-between` for full-width cards), `max-w-full`, `min-w-0`, and `min-h-9` (`2.25rem`).
- Button groups on narrow screens must use `flex-wrap` (`layout-flex-wrap`) so adjacent buttons wrap cleanly onto a second row instead of clipping or overflowing.
- Single-line labels inside buttons use `whitespace-nowrap shrink-0`, while dynamic URLs or long handles inside constrained rows must include `truncate` (`overflow: hidden; text-overflow: ellipsis;`).

## 5. Media, Typography & Overlap Prevention
- All `<img>`, `<video>`, and `<svg>` elements must remain constrained (`max-width: 100%`) inside aspect-ratio containers (`aspect-[...]`, `overflow-hidden`) using `object-cover` (photos) or `object-contain` (logos) to prevent distortion or clipping.
- Text nodes inside flex/grid tracks must include `min-w-0` paired with `truncate` or `overflow-wrap: anywhere` (`layout-text-safe`).
- Absolutely positioned overlays (such as scrims or integrated badges) must sit inside `relative overflow-hidden` frames with measured contrast scrims and sufficient inset spacing so text never collides with adjacent elements.
