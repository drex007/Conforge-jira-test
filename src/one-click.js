import { applySavedCard } from "./checkout.js";

/** One-click checkout: pays with the customer's default saved card. */
export function oneClickCheckout(order, customer) {
  const card = customer?.savedCards?.find((saved) => saved.isDefault);

  if (!card) {
    throw new Error("Set a default saved card to use one-click checkout");
  }

  return { ...applySavedCard(order, card), checkout: "one_click" };
}
