// Exercise 4: Bug hunt. This code "works" in a demo and breaks in production.
// It was written by someone who thinks in Swift. Every function has at least one
// JS-specific bug. Run `npm run day1`, read the failing tests, fix the code,
// and for each bug write a one-line comment: "BUG: ... / FIX: ...".
// Do not change the tests or the function signatures.

/** Adds an item to a cart and returns the cart. Each call without a cart
 *  should start from an empty cart. */
const EMPTY_CART: string[] = [];
export function addToCart(item: string, cart = EMPTY_CART): string[] {
  cart.push(item);
  return cart;
}

/** Builds one click handler per button. handlers[i]() should return
 *  "Button i clicked". */
export function makeHandlers(count: number): Array<() => string> {
  const handlers: Array<() => string> = [];
  for (var i = 0; i < count; i++) {
    handlers.push(() => `Button ${i} clicked`);
  }
  return handlers;
}

/** Returns the page size from config, defaulting to 20 when it is not set.
 *  A page size of 0 is a valid setting ("no paging"). */
export function pageSize(config: { pageSize?: number | null }): number {
  return config.pageSize || 20;
}

/** Sorts version numbers ascending, e.g. [10, 9, 100] -> [9, 10, 100],
 *  and must not reorder the caller's array. */
export function sortVersions(versions: number[]): number[] {
  return versions.sort();
}

/** True when the user typed the expected PIN. Input comes from a text field. */
export function isCorrectPin(typed: string, expected: number): boolean {
  // eslint-disable-next-line eqeqeq
  return (typed as unknown) == expected;
}

/** Returns a copy of the settings with darkMode toggled. The caller's object,
 *  including the nested `ui` object, must not change. */
export function toggleDarkMode(settings: { ui: { darkMode: boolean; fontSize: number } }) {
  const copy = { ...settings };
  copy.ui.darkMode = !copy.ui.darkMode;
  return copy;
}
