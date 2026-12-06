import { expect, test } from "bun:test";
import { formatDisplayName } from "./display-name";

test("trims a spaced name", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada");
});

test("keeps a plain name", () => {
  expect(formatDisplayName("Ada")).toBe("Ada");
});
