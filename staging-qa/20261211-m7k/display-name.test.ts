import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims whitespace on both sides", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("preserves a name without extra whitespace", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
