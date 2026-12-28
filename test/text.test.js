import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords, shorten, slugify } from "../src/text.js";

test("slugify keeps letters and digits, and joins them with single hyphens", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Crème brûlée: 2 ways  "), "creme-brulee-2-ways");
  assert.equal(slugify("!?"), "");
});

test("countWords ignores extra whitespace", () => {
  assert.equal(countWords("  one\ttwo\n three "), 3);
  assert.equal(countWords(" "), 0);
});

test("shorten cuts long texts only", () => {
  assert.equal(shorten("short", 10), "short");
  assert.equal(shorten("one two three", 7), "one...");
  assert.equal(shorten("abcdefghijk", 10), "abcdefg...");
});

test("shorten never returns more than the limit", () => {
  for (let limit = 0; limit <= 14; limit++) assert.ok(shorten("one two three", limit).length <= limit);
});
