import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { Harvest } from '@/types/agribox.types';

export function getProducerHarvests(state: DemoSeedState, producerId: string): Harvest[] {
  return state.harvests.filter(
    (harvest) => harvest.producerId === producerId && harvest.status !== 'archived',
  );
}

export function getProducerTotalDeclaredStock(state: DemoSeedState, producerId: string): number {
  return getProducerHarvests(state, producerId).reduce(
    (total, harvest) => total + harvest.quantityBags,
    0,
  );
}

export function getProducerAvailableStock(state: DemoSeedState, producerId: string): number {
  const reservedQuantity = state.orders
    .filter(
      (order) => order.producerId === producerId && order.status !== 'draft' && order.status !== 'cancelled',
    )
    .reduce((total, order) => total + order.quantityBags, 0);

  return Math.max(0, getProducerTotalDeclaredStock(state, producerId) - reservedQuantity);
}
