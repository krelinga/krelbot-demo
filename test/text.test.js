import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords, readingLabel, readingMinutes, slugify } from "../src/text.js";

test("slugify keeps letters and digits, and joins them with single hyphens", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Crème brûlée: 2 ways  "), "creme-brulee-2-ways");
  assert.equal(slugify("!?"), "");
});

test("countWords ignores extra whitespace", () => {
  assert.equal(countWords("  one\ttwo\n three "), 3);
  assert.equal(countWords(" "), 0);
});

test("readingMinutes rounds up", () => {
  assert.equal(readingMinutes(""), 0);
  assert.equal(readingMinutes("word"), 1);
  assert.equal(readingMinutes("word ".repeat(200)), 1);
  assert.equal(readingMinutes("word ".repeat(201)), 2);
});

test("readingLabel says when there is nothing to read", () => {
  assert.equal(readingLabel("word ".repeat(300)), "2 min read");
  assert.equal(readingLabel(" "), "Nothing to read");
});
