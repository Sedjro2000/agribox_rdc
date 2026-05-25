import { getAdminStats } from '@/features/admin/admin.selectors';
import { useDemoStore } from '@/stores/demo.store';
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

export type ApiResult<T = void> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

export type DeclareHarvestPayload = {
  producerId: string;
  productType: 'maize';
  quantityBags: number;
  bagWeightKg: number;
  harvestedAt: string;
  fieldName: string;
  location: string;
  status?: 'declared' | 'verified' | 'archived';
};

export type CreateOfferPayload = {
  producerId: string;
  harvestId: string;
  productType: 'maize';
  unitPriceFc: number;
  quantityBags: number;
  location: string;
  status?: 'draft' | 'published' | 'closed' | 'sold_out';
};

export type CreateOrderPayload = {
  offerId: string;
  buyerId: string;
  quantityBags: number;
};

export type CreateCreditRequestPayload = {
  producerId: string;
  amountFc: number;
  purpose: string;
};

function selectDemoStateSnapshot(state: ReturnType<typeof useDemoStore.getState>): DemoSeedState {
  return {
    users: state.users,
    activeUserId: state.activeUserId,
    harvests: state.harvests,
    offers: state.offers,
    orders: state.orders,
    escrowTransactions: state.escrowTransactions,
    deliveries: state.deliveries,
    creditScores: state.creditScores,
    creditRequests: state.creditRequests,
  };
}

async function parseResponse<T>(response: Response): Promise<ApiResult<T>> {
  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    return {
      ok: false,
      error: payload?.error ?? 'Une erreur inattendue est survenue.',
    };
  }

  if (response.status === 204) {
    return { ok: true };
  }

  const data = (await response.json()) as T;
  return { ok: true, data };
}

async function requestJson<T>(input: string, init?: RequestInit): Promise<ApiResult<T>> {
  const response = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  return parseResponse<T>(response);
}

function shouldUseHttpApi() {
  return import.meta.env.DEV && typeof window !== 'undefined';
}

export const demoApi = {
  subscribeDemoState(listener: () => void) {
    return useDemoStore.subscribe(listener);
  },

  getDemoStateSnapshot(): DemoSeedState {
    return selectDemoStateSnapshot(useDemoStore.getState());
  },

  setActiveUser(userId: string) {
    return useDemoStore.getState().setActiveUser(userId);
  },

  resetDemo() {
    useDemoStore.getState().resetDemo();
  },

  async getUsers(): Promise<ApiResult<DemoUser[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<DemoUser[]>('/api/users');
    }

    return { ok: true, data: useDemoStore.getState().users };
  },

  async getHarvests(): Promise<ApiResult<Harvest[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<Harvest[]>('/api/harvests');
    }

    return { ok: true, data: useDemoStore.getState().harvests };
  },

  async getOffers(): Promise<ApiResult<Offer[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<Offer[]>('/api/offers');
    }

    return { ok: true, data: useDemoStore.getState().offers };
  },

  async getOrders(): Promise<ApiResult<Order[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<Order[]>('/api/orders');
    }

    return { ok: true, data: useDemoStore.getState().orders };
  },

  async getEscrowTransactions(): Promise<ApiResult<EscrowTransaction[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<EscrowTransaction[]>('/api/escrow-transactions');
    }

    return { ok: true, data: useDemoStore.getState().escrowTransactions };
  },

  async getDeliveries(): Promise<ApiResult<Delivery[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<Delivery[]>('/api/deliveries');
    }

    return { ok: true, data: useDemoStore.getState().deliveries };
  },

  async getCreditScores(): Promise<ApiResult<CreditScore[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<CreditScore[]>('/api/credit-scores');
    }

    return { ok: true, data: useDemoStore.getState().creditScores };
  },

  async getCreditRequests(): Promise<ApiResult<CreditRequest[]>> {
    if (shouldUseHttpApi()) {
      return requestJson<CreditRequest[]>('/api/credit-requests');
    }

    return { ok: true, data: useDemoStore.getState().creditRequests };
  },

  async declareHarvest(payload: DeclareHarvestPayload): Promise<ApiResult<Harvest>> {
    if (shouldUseHttpApi()) {
      return requestJson<Harvest>('/api/harvests', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    const state = useDemoStore.getState();
    const previousIds = new Set(state.harvests.map((item) => item.id));
    const result = state.declareHarvest(payload);
    if (!result.ok) {
      return result;
    }

    const createdHarvest = useDemoStore
      .getState()
      .harvests.find((item) => !previousIds.has(item.id));

    return createdHarvest
      ? { ok: true, data: createdHarvest }
      : { ok: false, error: 'Récolte créée mais introuvable après mutation.' };
  },

  async createOffer(payload: CreateOfferPayload): Promise<ApiResult<Offer>> {
    if (shouldUseHttpApi()) {
      return requestJson<Offer>('/api/offers', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    return useDemoStore.getState().createOffer(payload);
  },

  async createOrder(payload: CreateOrderPayload): Promise<ApiResult<Order>> {
    if (shouldUseHttpApi()) {
      return requestJson<Order>('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    return useDemoStore.getState().createOrder(payload);
  },

  async simulatePayment(orderId: string): Promise<ApiResult<EscrowTransaction>> {
    if (shouldUseHttpApi()) {
      return requestJson<EscrowTransaction>('/api/payments/simulate', {
        method: 'POST',
        body: JSON.stringify({ orderId }),
      });
    }

    return useDemoStore.getState().simulatePayment(orderId);
  },

  async markDeliveryInTransit(orderId: string): Promise<ApiResult<Order>> {
    if (shouldUseHttpApi()) {
      return requestJson<Order>(`/api/orders/${orderId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'in_transit' }),
      });
    }

    const result = useDemoStore.getState().markDeliveryInTransit(orderId);
    if (!result.ok) {
      return result;
    }

    const order = useDemoStore.getState().orders.find((item) => item.id === orderId);
    return order
      ? { ok: true, data: order }
      : { ok: false, error: 'Commande introuvable après passage en transit.' };
  },

  async confirmDelivery(orderId: string): Promise<ApiResult<Delivery>> {
    if (shouldUseHttpApi()) {
      return requestJson<Delivery>('/api/delivery/confirm', {
        method: 'POST',
        body: JSON.stringify({ orderId }),
      });
    }

    return useDemoStore.getState().confirmDelivery(orderId);
  },

  async releaseFunds(orderId: string): Promise<ApiResult<EscrowTransaction>> {
    if (shouldUseHttpApi()) {
      return requestJson<EscrowTransaction>('/api/escrow/release', {
        method: 'POST',
        body: JSON.stringify({ orderId }),
      });
    }

    return useDemoStore.getState().releaseFunds(orderId);
  },

  async createCreditRequest(
    payload: CreateCreditRequestPayload,
  ): Promise<ApiResult<CreditRequest>> {
    if (shouldUseHttpApi()) {
      return requestJson<CreditRequest>('/api/credit-requests', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    return useDemoStore.getState().createCreditRequest(payload);
  },

  async getAdminStats(): Promise<ApiResult<AdminStats>> {
    if (shouldUseHttpApi()) {
      return requestJson<AdminStats>('/api/admin/stats');
    }

    return { ok: true, data: getAdminStats(useDemoStore.getState()) };
  },
};
