import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims surrounding whitespace from a display name", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("preserves a display name without surrounding whitespace", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
