import assert from "node:assert/strict";
import test from "node:test";
import { assertInt64, assertUint64 } from "./primitives.ts";

test("2^63 fits uint64 and does not fit int64", () => {
  const two63 = 9223372036854775808n;
  assert.equal(assertInt64(two63 - 1n), 9223372036854775807n);
  assert.throws(() => assertInt64(two63), /out of range/);
  assert.equal(assertUint64(two63), two63);
  assert.equal(assertUint64(18446744073709551615n), 18446744073709551615n);
  assert.throws(() => assertUint64(18446744073709551616n), /out of range/);
  assert.equal(assertInt64(-9223372036854775808n), -9223372036854775808n);
  assert.throws(() => assertInt64(-9223372036854775809n), /out of range/);
});
