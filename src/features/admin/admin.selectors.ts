import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { AdminStats } from '@/types/agribox.types';
import { getEscrowLockedAmount, getEscrowReleasedAmount } from '@/features/escrow/escrow.selectors';
import { getPublishedOffers } from '@/features/offers/offer.selectors';
import { getProducerTotalDeclaredStock } from '@/features/harvests/harvest.selectors';

export function getAdminStats(state: DemoSeedState): AdminStats {
  const producers = state.users.filter((user) => user.role === 'producer');
  const averageCreditScore =
    state.creditScores.length > 0
      ? Math.round(
          state.creditScores.reduce((total, item) => total + item.score, 0) /
            state.creditScores.length,
        )
      : 0;

  return {
    activeProducers: producers.length,
    declaredStockBags: producers.reduce(
      (total, producer) => total + getProducerTotalDeclaredStock(state, producer.id),
      0,
    ),
    publishedOffers: getPublishedOffers(state).length,
    ordersCount: state.orders.length,
    escrowLockedAmountFc: getEscrowLockedAmount(state),
    escrowReleasedAmountFc: getEscrowReleasedAmount(state),
    creditRequestsCount: state.creditRequests.length,
    averageCreditScore,
  };
}
