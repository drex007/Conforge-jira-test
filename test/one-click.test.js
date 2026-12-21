import assert from "node:assert/strict";
import { test } from "node:test";

import { oneClickCheckout } from "../src/one-click.js";

test("uses the default saved card", () => {
  const customer = {
    savedCards: [
      { token: "tok_1", last4: "1111", isDefault: false },
      { token: "tok_2", last4: "4242", isDefault: true },
    ],
  };

  const order = oneClickCheckout({ id: 7 }, customer);

  assert.equal(order.checkout, "one_click");
  assert.equal(order.cardLast4, "4242");
});

test("requires a default saved card", () => {
  assert.throws(() => oneClickCheckout({ id: 7 }, { savedCards: [] }), /default saved card/);
});
