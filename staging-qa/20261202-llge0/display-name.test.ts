import { expect, test } from "bun:test"
import { formatDisplayName } from "./display-name"

test("trims surrounding whitespace", () => {
  expect(formatDisplayName(" Ada ")).toBe("Ada")
})

test("keeps an already clean name", () => {
  expect(formatDisplayName("Ada")).toBe("Ada")
})
