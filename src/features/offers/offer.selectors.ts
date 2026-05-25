import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { Offer } from '@/types/agribox.types';

export function getPublishedOffers(state: DemoSeedState): Offer[] {
  return state.offers.filter((offer) => offer.status === 'published');
}

export function getOfferById(state: DemoSeedState, offerId: string): Offer | undefined {
  return state.offers.find((offer) => offer.id === offerId);
}

export function getOfferAvailableQuantity(state: DemoSeedState, offerId: string): number {
  const offer = getOfferById(state, offerId);

  if (!offer) {
    return 0;
  }

  const reservedQuantity = state.orders
    .filter((order) => order.offerId === offerId && order.status !== 'cancelled')
    .reduce((total, order) => total + order.quantityBags, 0);

  return Math.max(0, offer.quantityBags - reservedQuantity);
}

