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

