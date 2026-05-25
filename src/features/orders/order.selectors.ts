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

export function getSellerOrders(state: DemoSeedState, farmerId: string): Order[] {
  return state.orders
    .filter((order) => order.producerId === farmerId)
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function getBuyerOrders(state: DemoSeedState, buyerId: string): Order[] {
  return state.orders
    .filter((order) => order.buyerId === buyerId)
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}
