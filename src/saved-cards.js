/** The most cards one customer can save for one-click checkout. */
export const MAX_SAVED_CARDS = 5;

/** Saves a card for one-click checkout, enforcing the per-customer limit. */
export function saveCard(customer, card) {
  const savedCards = customer?.savedCards ?? [];

  if (savedCards.length >= MAX_SAVED_CARDS) {
    throw new Error(`A customer can save at most ${MAX_SAVED_CARDS} cards`);
  }

  if (savedCards.some((saved) => saved.token === card.token)) {
    return customer;
  }

  return { ...customer, savedCards: [...savedCards, card] };
}
