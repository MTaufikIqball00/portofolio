import assert from "node:assert";
import test from "node:test";
import { cn, formatDate } from "../src/lib/utils/cn";

test("cn merges truthy class names and ignores falsy values", () => {
  assert.strictEqual(cn("px-4", "py-2", false && "hidden", undefined, null, "text-sm"), "px-4 py-2 text-sm");
  assert.strictEqual(cn(), "");
});

test("formatDate formats ISO dates in Indonesian short-month format deterministically", () => {
  assert.strictEqual(formatDate("2026-12-13T12:00:00Z"), "13 Des 2026");
  assert.strictEqual(formatDate("2026-08-14T00:00:00Z"), "14 Agt 2026");
  assert.strictEqual(formatDate("not-a-date"), "not-a-date");
});
