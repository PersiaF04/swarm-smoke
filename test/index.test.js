import assert from "node:assert/strict";
import test from "node:test";
import { capitalize } from "../src/index.js";

test("capitalize upper-cases the first letter", () => {
  assert.equal(capitalize("swarm"), "Swarm");
});
