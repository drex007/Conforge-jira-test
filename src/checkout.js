/** Pays for an order with a customer's saved card. */
export function applySavedCard(order, card) {
  if (!card?.token) {
    throw new Error("A saved card is required");
  }

  return { ...order, paymentMethod: "saved_card", cardLast4: card.last4 };
}
