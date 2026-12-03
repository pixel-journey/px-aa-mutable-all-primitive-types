import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { keyCount, setPrimitive } from "./primitives.ts";

describe("keyCount", () => {
  it("is 2 after setting level and name", () => {
    let map = setPrimitive({}, "level", "uint8", 3);
    map = setPrimitive(map, "name", "string", "oak");
    assert.equal(keyCount(map), 2);
  });
});
