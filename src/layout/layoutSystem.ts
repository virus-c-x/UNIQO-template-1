/**
 * Mandatory Layout & Responsive System Tokens and Primitives
 * All future components and modifications must compose layout containers,
 * responsive grids, buttons, and media frames using these constraints.
 */

export const LAYOUT_TOKENS = {
  containerMaxWidth: 'max-w-[1100px]',
  gutter: 'px-4 sm:px-8',
  verticalRhythm: 'py-6 sm:py-10',
  sectionGap: 'gap-4 lg:gap-5',
  innerGap: 'gap-3.5',
  tightGap: 'gap-2.5',
  controlMinHeight: 'min-h-9',
} as const;

export const LAYOUT_CLASSES = {
  /** Root page container: prevents horizontal overflow and enforces fluid gutters */
  pageShell:
    'layout-shell relative z-10 mx-auto flex min-h-screen w-full max-w-[1100px] flex-col justify-center px-4 py-6 sm:px-8 sm:py-10',

  /** Primary asymmetric responsive grid: single-column mobile, 12-col desktop */
  splitGrid:
    'layout-grid grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5 [&>*]:min-w-0',

  /** Equal-track responsive grid for link/media pairs */
  pairGrid:
    'layout-grid grid grid-cols-1 gap-3.5 sm:grid-cols-2 [&>*]:min-w-0',

  /** Contained card surface preventing child overflow or clipping */
  containedCard: 'layout-card min-w-0 max-w-full overflow-hidden',

  /** Aligned flex row that wraps safely on narrow viewports */
  safeFlexRow: 'layout-flex-wrap flex flex-wrap items-center gap-2.5 min-w-0 max-w-full',

  /** Button / interactive control with guaranteed alignment and containment */
  controlButton:
    'layout-control inline-flex max-w-full min-w-0 items-center justify-center gap-2 whitespace-nowrap shrink-0',

  /** Fluid media container preserving aspect ratio without distortion */
  mediaFrame: 'layout-media relative w-full max-w-full overflow-hidden',

  /** Safe text block that truncates or wraps cleanly inside narrow tracks */
  safeText: 'layout-text-safe min-w-0 max-w-full',
} as const;
