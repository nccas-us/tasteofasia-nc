import { test } from "node:test";
import assert from "node:assert/strict";
import {
  categoryForBoothType,
  requiredCellCount,
  validateSelection,
  diffSelection,
  ZONES_BY_CATEGORY,
  type SelectableBooth,
} from "./rules.ts";

const FOOD_10 = "Food Vendor Booth (10' x 10') - Early Bird: $249 | Standard: $349";
const FOOD_20 = "Food Vendor Booth (10' x 20') - Early Bird: $488 | Standard: $688";
const BAZAAR_10 = "Bazaar/Merchandise/Exhibitor Booth (10' x 10') - Early Bird: $199 | Standard: $299";
const BAZAAR_20 = "Bazaar/Merchandise/Exhibitor Booth (10' x 20') - Early Bird: $388 | Standard: $588";
const TRUCK_20 = "Food Truck (10' x 20') - Early Bird: $499 | Standard: $599";
const TRUCK_BIG = "Food Truck (Larger than 10' x 20') - Early Bird: $599 | Standard: $699";

const BOOTHS: SelectableBooth[] = [
  { code: "A15", zone: "A", adjacent: ["A13", "A17"] },
  { code: "A16", zone: "A", adjacent: ["A14", "A18"] },
  { code: "A17", zone: "A", adjacent: ["A15", "A19"] },
  { code: "A19", zone: "A", adjacent: ["A17", "A21"] },
  { code: "C1", zone: "C", adjacent: ["C3"] },
  { code: "C3", zone: "C", adjacent: ["C1", "C5"] },
  { code: "F1", zone: "F", adjacent: [] },
];

test("maps each booth type to its category", () => {
  assert.equal(categoryForBoothType(FOOD_10), "food");
  assert.equal(categoryForBoothType(FOOD_20), "food");
  assert.equal(categoryForBoothType(BAZAAR_10), "bazaar");
  assert.equal(categoryForBoothType(TRUCK_BIG), "food_truck");
  assert.equal(categoryForBoothType("Something else"), null);
});

test("food uses zones A and B, bazaar C D E, trucks F", () => {
  assert.deepEqual(ZONES_BY_CATEGORY.food, ["A", "B"]);
  assert.deepEqual(ZONES_BY_CATEGORY.bazaar, ["C", "D", "E"]);
  assert.deepEqual(ZONES_BY_CATEGORY.food_truck, ["F"]);
});

test("10x20 needs two cells, but a food truck needs only one", () => {
  assert.equal(requiredCellCount(FOOD_10), 1);
  assert.equal(requiredCellCount(FOOD_20), 2);
  assert.equal(requiredCellCount(BAZAAR_20), 2);
  // F cells are drawn double-width already, so a truck never pairs.
  assert.equal(requiredCellCount(TRUCK_20), 1);
  assert.equal(requiredCellCount(TRUCK_BIG), 1);
});

test("accepts a single cell in the right zone", () => {
  assert.deepEqual(validateSelection(FOOD_10, ["A15"], BOOTHS), { ok: true });
});

test("accepts an empty selection, because choosing a booth is optional", () => {
  assert.deepEqual(validateSelection(FOOD_10, [], BOOTHS), { ok: true });
});

test("rejects a booth outside the vendor's category zones", () => {
  const r = validateSelection(FOOD_10, ["C1"], BOOTHS);
  assert.equal(r.ok, false);
  assert.match(r.error, /zone/i);
});

test("rejects the wrong number of cells", () => {
  const r = validateSelection(FOOD_20, ["A15"], BOOTHS);
  assert.equal(r.ok, false);
  assert.match(r.error, /2 booths/);
});

test("accepts two adjacent cells for a 10x20 booth", () => {
  assert.deepEqual(validateSelection(FOOD_20, ["A15", "A17"], BOOTHS), { ok: true });
});

test("rejects two cells that are not adjacent", () => {
  const r = validateSelection(FOOD_20, ["A15", "A19"], BOOTHS);
  assert.equal(r.ok, false);
  assert.match(r.error, /next to each other/i);
});

test("rejects two cells facing each other across a path", () => {
  // A16 sits across the walkway from A15 and is closer than A17, which is
  // why adjacency is by parity rather than distance.
  const r = validateSelection(FOOD_20, ["A15", "A16"], BOOTHS);
  assert.equal(r.ok, false);
});

test("rejects an unknown booth code", () => {
  const r = validateSelection(FOOD_10, ["Z99"], BOOTHS);
  assert.equal(r.ok, false);
  assert.match(r.error, /Z99/);
});

test("rejects a duplicated code", () => {
  const r = validateSelection(FOOD_20, ["A15", "A15"], BOOTHS);
  assert.equal(r.ok, false);
  assert.match(r.error, /same booth twice/i);
});

test("rejects an unrecognised booth type", () => {
  const r = validateSelection("Mystery booth", ["A15"], BOOTHS);
  assert.equal(r.ok, false);
});

test("diffSelection adds new codes and keeps unchanged ones", () => {
  const { toRelease, toAdd, unchanged } = diffSelection(["A15"], ["A15", "A17"]);
  assert.deepEqual(toRelease, []);
  assert.deepEqual(toAdd, ["A17"]);
  assert.deepEqual(unchanged, ["A15"]);
});

test("diffSelection releases codes dropped from the selection", () => {
  const { toRelease, toAdd } = diffSelection(["A15", "A17"], ["A15"]);
  assert.deepEqual(toRelease, ["A17"]);
  assert.deepEqual(toAdd, []);
});

test("diffSelection clears everything when target is empty", () => {
  const { toRelease, toAdd } = diffSelection(["C1", "C3"], []);
  assert.deepEqual(toRelease.sort(), ["C1", "C3"]);
  assert.deepEqual(toAdd, []);
});

test("diffSelection is a no-op when target equals current (order-independent)", () => {
  const { toRelease, toAdd, unchanged } = diffSelection(["A15", "A17"], ["A17", "A15"]);
  assert.deepEqual(toRelease, []);
  assert.deepEqual(toAdd, []);
  assert.deepEqual(unchanged.sort(), ["A15", "A17"]);
});

test("diffSelection dedupes a target that repeats a code", () => {
  const { toAdd } = diffSelection([], ["F1", "F1"]);
  assert.deepEqual(toAdd, ["F1"]);
});
