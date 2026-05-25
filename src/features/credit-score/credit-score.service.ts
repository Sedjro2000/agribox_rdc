import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { CreditScore, Producer } from '@/types/agribox.types';
import { getEscrowReleasedAmount } from '@/features/escrow/escrow.selectors';
import { getPublishedOffers } from '@/features/offers/offer.selectors';
import { getProducerHarvests, getProducerTotalDeclaredStock } from '@/features/harvests/harvest.selectors';
import { getProducerOrders } from '@/features/orders/order.selectors';

const CREDIT_SCORE_MAX = 100;
const CREDIT_SCORE_ELIGIBILITY_THRESHOLD = 60;

export function calculateCreditScore(
  state: DemoSeedState,
  producerId: string,
): Omit<CreditScore, 'id' | 'producerId' | 'updatedAt'> {
  const producerHarvests = getProducerHarvests(state, producerId);
  const producerOrders = getProducerOrders(state, producerId);
  const producerOffers = getPublishedOffers(state).filter((offer) => offer.producerId === producerId);
  const releasedEscrowAmount = getEscrowReleasedAmount({
    ...state,
    escrowTransactions: state.escrowTransactions.filter((escrow) => {
      const linkedOrder = state.orders.find((order) => order.id === escrow.orderId);
      return linkedOrder?.producerId === producerId;
    }),
  });

  const productionRegularity = Math.min(
    30,
    getProducerTotalDeclaredStock(state, producerId) / 5,
  );
  const verifiedStock = Math.min(
    20,
    producerHarvests.filter((harvest) => harvest.status === 'verified').length * 10,
  );
  const completedTransactions = Math.min(
    30,
    producerOrders.filter((order) => order.status === 'completed').length * 15 +
      producerOffers.length * 3,
  );
  const escrowReliability = Math.min(20, releasedEscrowAmount > 0 ? 10 : 0);

  const score = Math.round(
    productionRegularity + verifiedStock + completedTransactions + escrowReliability,
  );

  return {
    score,
    maxScore: CREDIT_SCORE_MAX,
    level: score >= 60 ? 'green' : score >= 35 ? 'orange' : 'red',
    eligibleForCredit: score >= CREDIT_SCORE_ELIGIBILITY_THRESHOLD,
    factors: {
      productionRegularity: Math.round(productionRegularity),
      verifiedStock: Math.round(verifiedStock),
      completedTransactions: Math.round(completedTransactions),
      escrowReliability: Math.round(escrowReliability),
    },
  };
}

export function getCreditEligibility(
  state: DemoSeedState,
  producerId: string,
): {
  eligible: boolean;
  score: number;
} {
  const score = calculateCreditScore(state, producerId);

  return {
    eligible: score.eligibleForCredit,
    score: score.score,
  };
}

export function getProducerCreditScoreRecord(
  state: DemoSeedState,
  producer: Producer,
): CreditScore | undefined {
  return state.creditScores.find((score) => score.producerId === producer.id);
}

