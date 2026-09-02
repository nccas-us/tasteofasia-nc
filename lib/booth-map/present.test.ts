import { test } from "node:test";
import assert from "node:assert/strict";
import { toPublicBooths, type BoothRow } from "./present.ts";

const rows: BoothRow[] = [
  { code: "A1", zone: "A", category: "food", status: "available", application_id: null, vendor_applications: null },
  { code: "A3", zone: "A", category: "food", status: "requested", application_id: "u1", vendor_applications: { business_name: "Bao House" } },
  { code: "A5", zone: "A", category: "food", status: "confirmed", application_id: "u2", vendor_applications: { business_name: "Thai Basil" } },
  { code: "A7", zone: "A", category: "food", status: "blocked", application_id: null, vendor_applications: null },
];

test("public view never reveals the name of a merely requested booth", () => {
  const out = toPublicBooths(rows, { includeNames: false });
  assert.equal(out.find((b) => b.code === "A3")!.vendorName, null);
});

test("public view shows the name of a confirmed booth", () => {
  const out = toPublicBooths(rows, { includeNames: false });
  assert.equal(out.find((b) => b.code === "A5")!.vendorName, "Thai Basil");
});

test("admin view reveals requested names too", () => {
  const out = toPublicBooths(rows, { includeNames: true });
  assert.equal(out.find((b) => b.code === "A3")!.vendorName, "Bao House");
});

test("carries status through unchanged", () => {
  const out = toPublicBooths(rows, { includeNames: false });
  assert.deepEqual(
    out.map((b) => b.status),
    ["available", "requested", "confirmed", "blocked"]
  );
});

test("never leaks application_id to the client", () => {
  const out = toPublicBooths(rows, { includeNames: true });
  for (const b of out) {
    assert.ok(!("application_id" in b));
  }
});
