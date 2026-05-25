import { useEffect, useMemo, useSyncExternalStore } from 'react';

import { getAdminStats } from '@/features/admin/admin.selectors';
import { demoApi, type ApiResult } from './demo-api';
import type { DemoSeedState } from '@/lib/seed/demo-data';
import type {
  AdminStats,
  CreditRequest,
  CreditScore,
  Delivery,
  DemoUser,
  EscrowTransaction,
  Harvest,
  Offer,
  Order,
} from '@/types/agribox.types';

type ResourceLoader<T> = () => Promise<ApiResult<T>>;
type ResourceSelector<T> = (state: DemoSeedState) => T;

const hydratedResources = new Set<string>();
const resourcePromises = new Map<string, Promise<void>>();

function useDemoResourceQuery<T>(
  resourceKey: string,
  selector: ResourceSelector<T>,
  loader?: ResourceLoader<T>,
) {
  const snapshot = useSyncExternalStore(
    demoApi.subscribeDemoState,
    () => selector(demoApi.getDemoStateSnapshot()),
    () => selector(demoApi.getDemoStateSnapshot()),
  );

  useEffect(() => {
    if (!loader || hydratedResources.has(resourceKey) || resourcePromises.has(resourceKey)) {
      return;
    }

    const hydrationPromise = loader()
      .then(() => {
        hydratedResources.add(resourceKey);
      })
      .finally(() => {
        resourcePromises.delete(resourceKey);
      });

    resourcePromises.set(resourceKey, hydrationPromise);
  }, [loader, resourceKey]);

  return snapshot;
}

export function useUsersQuery() {
  return useDemoResourceQuery('users', (state) => state.users, demoApi.getUsers);
}

export function useActiveUserIdQuery() {
  return useDemoResourceQuery('activeUserId', (state) => state.activeUserId);
}

export function useHarvestsQuery() {
  return useDemoResourceQuery('harvests', (state) => state.harvests, demoApi.getHarvests);
}

export function useOffersQuery() {
  return useDemoResourceQuery('offers', (state) => state.offers, demoApi.getOffers);
}

export function useOrdersQuery() {
  return useDemoResourceQuery('orders', (state) => state.orders, demoApi.getOrders);
}

export function useEscrowTransactionsQuery() {
  return useDemoResourceQuery(
    'escrowTransactions',
    (state) => state.escrowTransactions,
    demoApi.getEscrowTransactions,
  );
}

export function useDeliveriesQuery() {
  return useDemoResourceQuery('deliveries', (state) => state.deliveries, demoApi.getDeliveries);
}

export function useCreditScoresQuery() {
  return useDemoResourceQuery(
    'creditScores',
    (state) => state.creditScores,
    demoApi.getCreditScores,
  );
}

export function useCreditRequestsQuery() {
  return useDemoResourceQuery(
    'creditRequests',
    (state) => state.creditRequests,
    demoApi.getCreditRequests,
  );
}

export function useDemoSession() {
  const users = useUsersQuery();
  const activeUserId = useActiveUserIdQuery();
  const activeUser = users.find((user) => user.id === activeUserId);

  return {
    users,
    activeUserId,
    activeUser,
  };
}

export function useDemoShell() {
  const state = useDemoSession();

  return {
    ...state,
    setActiveUser: demoApi.setActiveUser,
    resetDemo: demoApi.resetDemo,
  };
}

export type DemoResourceState = {
  users: DemoUser[];
  activeUserId: string;
  harvests: Harvest[];
  offers: Offer[];
  orders: Order[];
  escrowTransactions: EscrowTransaction[];
  deliveries: Delivery[];
  creditScores: CreditScore[];
  creditRequests: CreditRequest[];
};

export function useDemoResourceState(): DemoResourceState {
  return {
    users: useUsersQuery(),
    activeUserId: useActiveUserIdQuery(),
    harvests: useHarvestsQuery(),
    offers: useOffersQuery(),
    orders: useOrdersQuery(),
    escrowTransactions: useEscrowTransactionsQuery(),
    deliveries: useDeliveriesQuery(),
    creditScores: useCreditScoresQuery(),
    creditRequests: useCreditRequestsQuery(),
  };
}

export function useAdminStatsQuery(): AdminStats {
  const users = useUsersQuery();
  const harvests = useHarvestsQuery();
  const offers = useOffersQuery();
  const orders = useOrdersQuery();
  const escrowTransactions = useEscrowTransactionsQuery();
  const deliveries = useDeliveriesQuery();
  const creditScores = useCreditScoresQuery();
  const creditRequests = useCreditRequestsQuery();

  return useMemo(
    () =>
      getAdminStats({
        users,
        activeUserId: '',
        harvests,
        offers,
        orders,
        escrowTransactions,
        deliveries,
        creditScores,
        creditRequests,
      }),
    [
      users,
      harvests,
      offers,
      orders,
      escrowTransactions,
      deliveries,
      creditScores,
      creditRequests,
    ],
  );
}
