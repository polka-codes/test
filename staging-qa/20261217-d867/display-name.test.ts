import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims a spaced display name", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("preserves a plain display name", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
