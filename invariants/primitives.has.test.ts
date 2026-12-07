import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { hasKey, isEmptyMap, setPrimitive } from "./primitives.ts";

describe("hasKey", () => {
  it("is false on an empty map and true after setPrimitive", () => {
    const empty = {};
    assert.equal(isEmptyMap(empty), true);
    assert.equal(hasKey(empty, "hp"), false);
    const next = setPrimitive(empty, "hp", "uint16", 12);
    assert.equal(hasKey(next, "hp"), true);
    assert.equal(hasKey(next, "mana"), false);
  });
});
