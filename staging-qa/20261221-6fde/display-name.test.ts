import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims both ends of a spaced display name", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("keeps an already trimmed display name", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
