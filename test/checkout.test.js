import assert from "node:assert/strict";
import { test } from "node:test";

import { applySavedCard } from "../src/checkout.js";

test("pays with the saved card", () => {
  const order = applySavedCard({ id: 1 }, { token: "tok_1", last4: "4242" });

  assert.equal(order.paymentMethod, "saved_card");
  assert.equal(order.cardLast4, "4242");
});

test("rejects a missing card", () => {
  assert.throws(() => applySavedCard({ id: 1 }, null), /saved card is required/);
});
