import test from "node:test";
import assert from "node:assert/strict";
import { calculatePriceEstimate } from "./pricing.ts";

test("calculates metal, stones, making charges, GST and total with fake values", () => {
  const estimate = calculatePriceEstimate(
    {
      purity: "22K",
      netWeight: "10g",
      makingChargePercent: 10,
      stoneValue: 5000,
    },
    { date: "2026-12-31", rate22k: 7000 },
    "2026-12-31"
  );

  assert.deepEqual(estimate, {
    metalValue: 70000,
    stoneValue: 5000,
    makingCharges: 7000,
    gst: 2460,
    total: 84460,
  });
});

test("returns null when rate date is outdated", () => {
  const estimate = calculatePriceEstimate(
    { purity: "22K", netWeight: "10g", makingChargePercent: 10 },
    { date: "2026-12-30", rate22k: 7000 },
    "2026-12-31"
  );
  assert.equal(estimate, null);
});

test("returns null when required product fields are missing", () => {
  const estimate = calculatePriceEstimate(
    { purity: "22K" },
    { date: "2026-12-31", rate22k: 7000 },
    "2026-12-31"
  );
  assert.equal(estimate, null);
});
