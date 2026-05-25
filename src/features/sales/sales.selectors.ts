import { getSellerEscrowLockedAmount, getSellerEscrowReleasedAmount } from '@/features/escrow/escrow.selectors';
import { getSellerOffers } from '@/features/offers/offer.selectors';
import { getSellerOrders } from '@/features/orders/order.selectors';
import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { SalesSummary } from '@/types/agribox.types';

export function getSalesSummary(state: DemoSeedState, farmerId: string): SalesSummary {
  const sellerOffers = getSellerOffers(state, farmerId);
  const sellerOrders = getSellerOrders(state, farmerId);

  return {
    activeOffers: sellerOffers.filter((offer) => offer.status === 'published').length,
    receivedOrders: sellerOrders.length,
    escrowLockedAmountFc: getSellerEscrowLockedAmount(state, farmerId),
    escrowReleasedAmountFc: getSellerEscrowReleasedAmount(state, farmerId),
    generatedRevenueFc: sellerOrders
      .filter((order) => order.status !== 'cancelled')
      .reduce((total, order) => total + order.totalAmountFc, 0),
  };
}
