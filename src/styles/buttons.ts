/**
 * Shared button styles, kept as plain class strings (rather than a Tailwind
 * `@utility`) so they work in both `.astro` and `.tsx` files and keep the same
 * cascade order relative to per-component variants like `disabled:`.
 */
const BUTTON_SURFACE =
  'origin-bottom rounded-md bg-accent text-white inset-shadow-[0_-2px_1px_var(--color-accent-dark),0_2px_1px_var(--color-accent-light)] transition-all hover:bg-accent-dark active:scale-[97%]'

const BUTTON_PRESSABLE = `${BUTTON_SURFACE} relative font-sans leading-none`

export const BUTTON_CLASSES = {
  /** Square, pressable button for a lone icon, used by `ThemeToggle` */
  icon: `${BUTTON_PRESSABLE} p-2`,
  /** Compact, pressable button used by `Button` and `LinkButton` */
  pressable: `${BUTTON_PRESSABLE} px-4 py-2`,
  /** Color, shape, hover and press treatment shared by every button-like element */
  surface: BUTTON_SURFACE,
}
