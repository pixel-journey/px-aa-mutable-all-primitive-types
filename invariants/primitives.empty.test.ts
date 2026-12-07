import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isEmptyMap, keyCount, setPrimitive } from "./primitives.ts";

describe("isEmptyMap", () => {
  it("is true on {} and false after setPrimitive", () => {
    assert.equal(isEmptyMap({}), true);
    assert.equal(keyCount({}), 0);
    const next = setPrimitive({}, "level", "uint8", 3);
    assert.equal(isEmptyMap(next), false);
    assert.equal(keyCount(next), 1);
  });
});
