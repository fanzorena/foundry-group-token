import { test } from "node:test";
import assert from "node:assert/strict";
import { bestSight, brightestLight, mergeOwnership } from "../scripts/merge.mjs";

test("the farthest-reaching light wins", () => {
  const torch = { bright: 20, dim: 40 }, lantern = { bright: 30, dim: 60 }, none = { bright: 0, dim: 0 };
  assert.equal(brightestLight([none, torch, lantern]), lantern);
  assert.equal(brightestLight([none, none]), none);
});

test("best sight: unlimited beats ranged, disabled never wins", () => {
  const dark = { sight: { enabled: true, range: 60 } };
  const human = { sight: { enabled: true, range: 0 } };
  const unlimited = { sight: { enabled: true, range: null } };
  const off = { sight: { enabled: false, range: 999 } };
  assert.equal(bestSight([human, dark, off]), dark);
  assert.equal(bestSight([dark, unlimited]), unlimited);
});

test("ownership keeps each user's highest level", () => {
  assert.deepEqual(mergeOwnership([{ default: 0, a: 3 }, { default: 2, b: 3, a: 1 }, undefined]), { default: 2, a: 3, b: 3 });
});
