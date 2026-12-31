/**
 * Shared button styles, kept as plain class strings (rather than a Tailwind
 * `@utility`) so they work in both `.astro` and `.tsx` files and keep the same
 * cascade order relative to per-component variants like `disabled:`.
 */
const BUTTON_SURFACE =
  'rounded-sm bg-accent text-white shadow-md transition-all hover:bg-accent-dark'

export const BUTTON_CLASSES = {
  /** Compact, pressable button used by `Button` and `LinkButton` */
  pressable: `${BUTTON_SURFACE} relative px-4 py-2 font-sans leading-none active:top-px`,
  /** Color, shape and hover treatment shared by every button-like element */
  surface: BUTTON_SURFACE,
}
