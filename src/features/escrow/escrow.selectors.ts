import type { DemoSeedState } from '@/lib/seed/demo-data';

export function getEscrowLockedAmount(state: DemoSeedState): number {
  return state.escrowTransactions
    .filter((escrow) => escrow.status === 'locked')
    .reduce((total, escrow) => total + escrow.amountFc, 0);
}

export function getEscrowReleasedAmount(state: DemoSeedState): number {
  return state.escrowTransactions
    .filter((escrow) => escrow.status === 'released')
    .reduce((total, escrow) => total + escrow.amountFc, 0);
}

export function getSellerEscrowLockedAmount(state: DemoSeedState, farmerId: string): number {
  return state.escrowTransactions
    .filter((escrow) => {
      const order = state.orders.find((item) => item.id === escrow.orderId);
      return order?.producerId === farmerId && escrow.status === 'locked';
    })
    .reduce((total, escrow) => total + escrow.amountFc, 0);
}

export function getSellerEscrowReleasedAmount(state: DemoSeedState, farmerId: string): number {
  return state.escrowTransactions
    .filter((escrow) => {
      const order = state.orders.find((item) => item.id === escrow.orderId);
      return order?.producerId === farmerId && escrow.status === 'released';
    })
    .reduce((total, escrow) => total + escrow.amountFc, 0);
}
