import { test } from "node:test";
import assert from "node:assert/strict";
import { addToCart, makeHandlers, pageSize, sortVersions, isCorrectPin, toggleDarkMode } from "./04-bug-hunt.ts";

test("addToCart starts from an empty cart each time", () => {
  assert.deepEqual(addToCart("apple"), ["apple"]);
  assert.deepEqual(addToCart("pear"), ["pear"]);
});

test("makeHandlers captures each index", () => {
  const hs = makeHandlers(3);
  assert.deepEqual(hs.map((h) => h()), ["Button 0 clicked", "Button 1 clicked", "Button 2 clicked"]);
});

test("pageSize respects 0 and defaults null/undefined", () => {
  assert.equal(pageSize({ pageSize: 0 }), 0);
  assert.equal(pageSize({ pageSize: null }), 20);
  assert.equal(pageSize({}), 20);
  assert.equal(pageSize({ pageSize: 50 }), 50);
});

test("sortVersions sorts numerically without mutating", () => {
  const input = [10, 9, 100, 1];
  assert.deepEqual(sortVersions(input), [1, 9, 10, 100]);
  assert.deepEqual(input, [10, 9, 100, 1]);
});

test("isCorrectPin rejects loose matches", () => {
  assert.equal(isCorrectPin("1234", 1234), true);
  assert.equal(isCorrectPin("01234", 1234), false);
  assert.equal(isCorrectPin(" 1234 ", 1234), false);
  assert.equal(isCorrectPin("", 0), false);
});

test("toggleDarkMode does not touch the original", () => {
  const original = { ui: { darkMode: false, fontSize: 14 } };
  const next = toggleDarkMode(original);
  assert.equal(next.ui.darkMode, true);
  assert.equal(original.ui.darkMode, false);
  assert.equal(next.ui.fontSize, 14);
});
