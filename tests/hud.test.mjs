import { test } from "node:test";
import assert from "node:assert/strict";

globalThis.HTMLElement = class {};
const hooks = {};
globalThis.Hooks = { once() {}, on: (name, fn) => (hooks[name] = fn) };
globalThis.document = { createElement: () => ({ dataset: {}, setAttribute() {}, addEventListener() {} }) };
globalThis.canvas = { tokens: { controlled: [{}, {}] } };
globalThis.game = { user: { isGM: true }, release: {} };
await import("../scripts/main.mjs");

const hud = { object: { document: { getFlag() {} } } };
const makeRoot = () => {
  const added = [];
  const root = Object.assign(new HTMLElement(), { querySelector: () => ({ append: el => added.push(el) }) });
  return { root, added };
};

test("v13: button is added when the HUD root is a <form>, whose [0] is its first field", () => {
  game.release.generation = 13;
  const { root, added } = makeRoot();
  root[0] = Object.assign(new HTMLElement(), { querySelector: () => null });
  hooks.renderTokenHUD(hud, root);
  assert.equal(added.length, 1);
});

test("v12: button is added when the HUD is a jQuery object", () => {
  game.release.generation = 12;
  const { root, added } = makeRoot();
  hooks.renderTokenHUD(hud, { 0: root });
  assert.equal(added.length, 1);
});
