import { getAdminStats } from '@/features/admin/admin.selectors';
import { getBuyerMarketplaceOffers } from '@/features/offers/offer.selectors';
import { getBuyerOrders, getSellerOrders } from '@/features/orders/order.selectors';
import { getSalesSummary } from '@/features/sales/sales.selectors';
import { getSellerOffers } from '@/features/offers/offer.selectors';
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
  SalesSummary,
} from '@/types/agribox.types';

export type ApiResult<T = void> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

type HttpApiResult<T = void> = ApiResult<T> & {
  status?: number;
};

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

async function parseResponse<T>(response: Response): Promise<HttpApiResult<T>> {
  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    return {
      ok: false,
      error:
        payload?.error ??
        `Une erreur inattendue est survenue (${response.status} ${response.statusText || 'API'}).`,
      status: response.status,
    };
  }

  if (response.status === 204) {
    return { ok: true };
  }

  const data = (await response.json()) as T;
  return { ok: true, data };
}

async function requestJson<T>(input: string, init?: RequestInit): Promise<HttpApiResult<T>> {
  try {
    const response = await fetch(input, {
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    });

    return parseResponse<T>(response);
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : 'Une erreur inattendue est survenue pendant la requête.',
    };
  }
}

function shouldFallbackToStore<T>(result: HttpApiResult<T>) {
  return !result.ok && (result.status === 404 || result.status === 0 || result.error.includes('Failed to fetch'));
}

async function requestJsonWithFallback<T>(
  input: string,
  fallback: () => Promise<ApiResult<T>> | ApiResult<T>,
  init?: RequestInit,
): Promise<ApiResult<T>> {
  const result = await requestJson<T>(input, init);

  if (shouldFallbackToStore(result)) {
    return fallback();
  }

  return result;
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
      return requestJsonWithFallback('/api/users', () => ({
        ok: true,
        data: useDemoStore.getState().users,
      }));
    }

    return { ok: true, data: useDemoStore.getState().users };
  },

  async getHarvests(): Promise<ApiResult<Harvest[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/harvests', () => ({
        ok: true,
        data: useDemoStore.getState().harvests,
      }));
    }

    return { ok: true, data: useDemoStore.getState().harvests };
  },

  async getOffers(): Promise<ApiResult<Offer[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/offers', () => ({
        ok: true,
        data: useDemoStore.getState().offers,
      }));
    }

    return { ok: true, data: useDemoStore.getState().offers };
  },

  async getOrders(): Promise<ApiResult<Order[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/orders', () => ({
        ok: true,
        data: useDemoStore.getState().orders,
      }));
    }

    return { ok: true, data: useDemoStore.getState().orders };
  },

  async getFarmerOffers(farmerId: string): Promise<ApiResult<Offer[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(`/api/farmers/${farmerId}/offers`, () => ({
        ok: true,
        data: getSellerOffers(useDemoStore.getState(), farmerId),
      }));
    }

    return { ok: true, data: getSellerOffers(useDemoStore.getState(), farmerId) };
  },

  async getFarmerOrders(farmerId: string): Promise<ApiResult<Order[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(`/api/farmers/${farmerId}/orders`, () => ({
        ok: true,
        data: getSellerOrders(useDemoStore.getState(), farmerId),
      }));
    }

    return { ok: true, data: getSellerOrders(useDemoStore.getState(), farmerId) };
  },

  async getFarmerSalesSummary(farmerId: string): Promise<ApiResult<SalesSummary>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(`/api/farmers/${farmerId}/sales-summary`, () => ({
        ok: true,
        data: getSalesSummary(useDemoStore.getState(), farmerId),
      }));
    }

    return { ok: true, data: getSalesSummary(useDemoStore.getState(), farmerId) };
  },

  async getMarketplaceOffers(buyerId: string): Promise<ApiResult<Offer[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        `/api/marketplace/offers?buyerId=${encodeURIComponent(buyerId)}`,
        () => ({
          ok: true,
          data: getBuyerMarketplaceOffers(useDemoStore.getState(), buyerId),
        }),
      );
    }

    return { ok: true, data: getBuyerMarketplaceOffers(useDemoStore.getState(), buyerId) };
  },

  async getBuyerOrders(buyerId: string): Promise<ApiResult<Order[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(`/api/buyers/${buyerId}/orders`, () => ({
        ok: true,
        data: getBuyerOrders(useDemoStore.getState(), buyerId),
      }));
    }

    return { ok: true, data: getBuyerOrders(useDemoStore.getState(), buyerId) };
  },

  async getEscrowTransactions(): Promise<ApiResult<EscrowTransaction[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/escrow-transactions', () => ({
        ok: true,
        data: useDemoStore.getState().escrowTransactions,
      }));
    }

    return { ok: true, data: useDemoStore.getState().escrowTransactions };
  },

  async getDeliveries(): Promise<ApiResult<Delivery[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/deliveries', () => ({
        ok: true,
        data: useDemoStore.getState().deliveries,
      }));
    }

    return { ok: true, data: useDemoStore.getState().deliveries };
  },

  async getCreditScores(): Promise<ApiResult<CreditScore[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/credit-scores', () => ({
        ok: true,
        data: useDemoStore.getState().creditScores,
      }));
    }

    return { ok: true, data: useDemoStore.getState().creditScores };
  },

  async getCreditRequests(): Promise<ApiResult<CreditRequest[]>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/credit-requests', () => ({
        ok: true,
        data: useDemoStore.getState().creditRequests,
      }));
    }

    return { ok: true, data: useDemoStore.getState().creditRequests };
  },

  async declareHarvest(payload: DeclareHarvestPayload): Promise<ApiResult<Harvest>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        '/api/harvests',
        async () => {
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
        {
          method: 'POST',
          body: JSON.stringify(payload),
        },
      );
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
      return requestJsonWithFallback('/api/offers', () => useDemoStore.getState().createOffer(payload), {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    return useDemoStore.getState().createOffer(payload);
  },

  async createOrder(payload: CreateOrderPayload): Promise<ApiResult<Order>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/orders', () => useDemoStore.getState().createOrder(payload), {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    return useDemoStore.getState().createOrder(payload);
  },

  async simulatePayment(orderId: string): Promise<ApiResult<EscrowTransaction>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        '/api/payments/simulate',
        () => useDemoStore.getState().simulatePayment(orderId),
        {
          method: 'POST',
          body: JSON.stringify({ orderId }),
        },
      );
    }

    return useDemoStore.getState().simulatePayment(orderId);
  },

  async markDeliveryInTransit(orderId: string): Promise<ApiResult<Order>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        `/api/orders/${orderId}`,
        () => {
          const result = useDemoStore.getState().markDeliveryInTransit(orderId);
          if (!result.ok) {
            return result;
          }

          const order = useDemoStore.getState().orders.find((item) => item.id === orderId);
          return order
            ? { ok: true, data: order }
            : { ok: false, error: 'Commande introuvable après passage en transit.' };
        },
        {
          method: 'PATCH',
          body: JSON.stringify({ status: 'in_transit' }),
        },
      );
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
      return requestJsonWithFallback(
        '/api/delivery/confirm',
        () => useDemoStore.getState().confirmDelivery(orderId),
        {
          method: 'POST',
          body: JSON.stringify({ orderId }),
        },
      );
    }

    return useDemoStore.getState().confirmDelivery(orderId);
  },

  async releaseFunds(orderId: string): Promise<ApiResult<EscrowTransaction>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        '/api/escrow/release',
        () => useDemoStore.getState().releaseFunds(orderId),
        {
          method: 'POST',
          body: JSON.stringify({ orderId }),
        },
      );
    }

    return useDemoStore.getState().releaseFunds(orderId);
  },

  async createCreditRequest(
    payload: CreateCreditRequestPayload,
  ): Promise<ApiResult<CreditRequest>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback(
        '/api/credit-requests',
        () => useDemoStore.getState().createCreditRequest(payload),
        {
          method: 'POST',
          body: JSON.stringify(payload),
        },
      );
    }

    return useDemoStore.getState().createCreditRequest(payload);
  },

  async getAdminStats(): Promise<ApiResult<AdminStats>> {
    if (shouldUseHttpApi()) {
      return requestJsonWithFallback('/api/admin/stats', () => ({
        ok: true,
        data: getAdminStats(useDemoStore.getState()),
      }));
    }

    return { ok: true, data: getAdminStats(useDemoStore.getState()) };
  },
};
