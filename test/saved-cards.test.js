import assert from "node:assert/strict";
import { test } from "node:test";

import { MAX_SAVED_CARDS, saveCard } from "../src/saved-cards.js";

test("saves a new card", () => {
  const customer = saveCard({ savedCards: [] }, { token: "tok_1", last4: "4242" });

  assert.equal(customer.savedCards.length, 1);
});

test("ignores a card that is already saved", () => {
  const card = { token: "tok_1", last4: "4242" };
  const customer = saveCard({ savedCards: [card] }, card);

  assert.equal(customer.savedCards.length, 1);
});

test("rejects cards beyond the limit", () => {
  const savedCards = Array.from({ length: MAX_SAVED_CARDS }, (_, index) => ({
    token: `tok_${index}`,
  }));

  assert.throws(() => saveCard({ savedCards }, { token: "tok_new" }), /at most 5 cards/);
});
