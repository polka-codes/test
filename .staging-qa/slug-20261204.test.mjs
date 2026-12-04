import assert from "node:assert/strict"
import { test } from "node:test"
import { toSlug } from "./slug-20261204.mjs"

test("trims, lowercases, and collapses whitespace runs to hyphens", () => {
  assert.equal(toSlug("  Hello \t\n WORLD  Again\t"), "hello-world-again")
})

test("returns an empty string for all-whitespace input", () => {
  assert.equal(toSlug(" \t\n\u00a0"), "")
})
