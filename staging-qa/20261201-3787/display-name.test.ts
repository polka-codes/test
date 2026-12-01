import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims surrounding spaces", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("preserves an already clean display name", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
