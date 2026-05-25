import type { DemoSeedState } from '@/lib/seed/demo-data';
import type { Order } from '@/types/agribox.types';

export function getProducerOrders(state: DemoSeedState, producerId: string): Order[] {
  return state.orders.filter((order) => order.producerId === producerId);
}

export function getOrderById(state: DemoSeedState, orderId: string): Order | undefined {
  return state.orders.find((order) => order.id === orderId);
}

export function getOrderTotalAmount(quantityBags: number, unitPriceFc: number): number {
  return quantityBags * unitPriceFc;
}

