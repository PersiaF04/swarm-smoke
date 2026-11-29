import assert from "node:assert/strict";
import test from "node:test";
import { truncate } from "../src/index.js";

test("returns a shorter string unchanged", () => {
  assert.equal(truncate("abc", 10), "abc");
});

test("returns a string exactly max long unchanged", () => {
  assert.equal(truncate("abcdef", 6), "abcdef");
});

test("truncates with a single ellipsis character", () => {
  assert.equal(truncate("Hello world", 8), "Hello w…");
});

test("truncated result has length max", () => {
  assert.equal(truncate("Hello world", 8).length, 8);
  assert.equal(truncate("abcdefghijk", 3).length, 3);
});

test("max of 1 yields only the ellipsis", () => {
  assert.equal(truncate("abc", 1), "…");
});

test("empty string is returned as empty for any max >= 0", () => {
  assert.equal(truncate("", 0), "");
  assert.equal(truncate("", 5), "");
});
