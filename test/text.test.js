import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords, slugify } from "../src/text.js";

test("slugify keeps letters and digits, and joins them with single hyphens", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Crème brûlée: 2 ways  "), "creme-brulee-2-ways");
  assert.equal(slugify("!?"), "");
});

test("countWords ignores extra whitespace", () => {
  assert.equal(countWords("  one\ttwo\n three "), 3);
  assert.equal(countWords(" "), 0);
});
