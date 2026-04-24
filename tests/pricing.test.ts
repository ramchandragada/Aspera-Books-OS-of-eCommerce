// Lightweight pricing assertions. Runs as `node --test tests/pricing.test.ts`
// after `npm run build` has typechecked the rest of the app.
// Kept dependency-free so it's trivial to run in CI.

import { strict as assert } from "node:assert";
import { test } from "node:test";
import { quoteFiling, quoteBooks, quotePremium, quoteCaAddon, quoteRescue, recommend } from "../lib/pricing";

test("Filing: ₹1,000 per GSTIN per month", () => {
  const q = quoteFiling(5);
  assert.equal(q.monthly, 5000);
  assert.equal(q.annual, 60000);
});

test("Books: ₹10,000 per marketplace per month", () => {
  const q = quoteBooks(2);
  assert.equal(q.monthly, 20000);
  assert.equal(q.annual, 240000);
});

test("Premium: flat ₹18,000/month", () => {
  const q = quotePremium();
  assert.equal(q.monthly, 18000);
  assert.equal(q.annual, 216000);
});

test("CA Add-on: ₹1,000 per state per month", () => {
  const q = quoteCaAddon(4);
  assert.equal(q.monthly, 4000);
});

test("Rescue: ₹30,000/state, 15% discount at 3+", () => {
  assert.equal(quoteRescue(1).total, 30000);
  assert.equal(quoteRescue(2).total, 60000);
  assert.equal(quoteRescue(3).total, Math.round(90000 * 0.85));
});

test("Recommendation: Premium for 3+ marketplaces", () => {
  const rec = recommend({ gstins: 4, marketplaces: 3, situation: "fine" });
  assert.equal(rec.primary, "premium");
});

test("Recommendation: Books for single marketplace multi-state", () => {
  const rec = recommend({ gstins: 4, marketplaces: 1, situation: "fine" });
  assert.equal(rec.primary, "books");
});

test("Recommendation: Filing for single GSTIN single marketplace", () => {
  const rec = recommend({ gstins: 1, marketplaces: 1, situation: "fine" });
  assert.equal(rec.primary, "filing");
});

test("Recommendation: includes Rescue when suspended", () => {
  const rec = recommend({ gstins: 3, marketplaces: 2, situation: "suspended" });
  assert.ok(rec.rescue);
});
