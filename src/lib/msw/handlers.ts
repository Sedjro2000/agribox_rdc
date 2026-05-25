import { http, HttpResponse, delay } from 'msw';

import { getAdminStats } from '@/features/admin/admin.selectors';
import { getBuyerMarketplaceOffers } from '@/features/offers/offer.selectors';
import { getBuyerOrders, getSellerOrders } from '@/features/orders/order.selectors';
import { getSellerOffers } from '@/features/offers/offer.selectors';
import { getSalesSummary } from '@/features/sales/sales.selectors';
import { useDemoStore } from '@/stores/demo.store';
import type { Delivery, OrderStatus } from '@/types/agribox.types';

const API_DELAY_MS = 250;

type HarvestPayload = {
  producerId: string;
  productType: 'maize';
  quantityBags: number;
  bagWeightKg: number;
  harvestedAt: string;
  fieldName: string;
  location: string;
  status?: 'declared' | 'verified' | 'archived';
};

type OfferPayload = {
  producerId: string;
  harvestId: string;
  productType: 'maize';
  unitPriceFc: number;
  quantityBags: number;
  location: string;
  status?: 'draft' | 'published' | 'closed' | 'sold_out';
};

type OrderPayload = {
  offerId: string;
  buyerId: string;
  quantityBags: number;
};

type CreditRequestPayload = {
  producerId: string;
  amountFc: number;
  purpose: string;
};

type OrderPatchPayload = {
  status?: OrderStatus;
};

function errorResponse(message: string, status = 400) {
  return HttpResponse.json({ error: message }, { status });
}

function getStoreState() {
  return useDemoStore.getState();
}

function getLatestDeliveryForOrder(orderId: string): Delivery | undefined {
  return getStoreState().deliveries.find((item) => item.orderId === orderId);
}

export const handlers = [
  http.get('/api/users', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().users);
  }),

  http.get('/api/harvests', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().harvests);
  }),

  http.post('/api/harvests', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as HarvestPayload;
    const previousIds = new Set(getStoreState().harvests.map((item) => item.id));
    const result = getStoreState().declareHarvest(payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    const createdHarvest = getStoreState().harvests.find((item) => !previousIds.has(item.id));
    return HttpResponse.json(createdHarvest, { status: 201 });
  }),

  http.patch('/api/harvests/:id', async ({ params, request }) => {
    await delay(API_DELAY_MS);
    const harvestId = String(params.id);
    const payload = (await request.json()) as Partial<HarvestPayload>;
    const result = getStoreState().updateHarvest(harvestId, payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    const updatedHarvest = getStoreState().harvests.find((item) => item.id === harvestId);
    return HttpResponse.json(updatedHarvest);
  }),

  http.delete('/api/harvests/:id', async ({ params }) => {
    await delay(API_DELAY_MS);
    const harvestId = String(params.id);
    const result = getStoreState().deleteHarvest(harvestId);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/offers', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().offers);
  }),

  http.get('/api/farmers/:farmerId/offers', async ({ params }) => {
    await delay(API_DELAY_MS);
    const farmerId = String(params.farmerId);
    return HttpResponse.json(getSellerOffers(getStoreState(), farmerId));
  }),

  http.post('/api/offers', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as OfferPayload;
    const result = getStoreState().createOffer(payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data, { status: 201 });
  }),

  http.patch('/api/offers/:id', async ({ params, request }) => {
    await delay(API_DELAY_MS);
    const offerId = String(params.id);
    const payload = (await request.json()) as Partial<OfferPayload>;
    const result = getStoreState().updateOffer(offerId, payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data);
  }),

  http.get('/api/orders', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().orders);
  }),

  http.get('/api/farmers/:farmerId/orders', async ({ params }) => {
    await delay(API_DELAY_MS);
    const farmerId = String(params.farmerId);
    return HttpResponse.json(getSellerOrders(getStoreState(), farmerId));
  }),

  http.get('/api/farmers/:farmerId/sales-summary', async ({ params }) => {
    await delay(API_DELAY_MS);
    const farmerId = String(params.farmerId);
    return HttpResponse.json(getSalesSummary(getStoreState(), farmerId));
  }),

  http.get('/api/marketplace/offers', async ({ request }) => {
    await delay(API_DELAY_MS);
    const buyerId = new URL(request.url).searchParams.get('buyerId');

    if (!buyerId) {
      return errorResponse("L'identifiant acheteur est obligatoire.");
    }

    return HttpResponse.json(getBuyerMarketplaceOffers(getStoreState(), buyerId));
  }),

  http.get('/api/buyers/:buyerId/orders', async ({ params }) => {
    await delay(API_DELAY_MS);
    const buyerId = String(params.buyerId);
    return HttpResponse.json(getBuyerOrders(getStoreState(), buyerId));
  }),

  http.get('/api/escrow-transactions', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().escrowTransactions);
  }),

  http.get('/api/deliveries', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().deliveries);
  }),

  http.get('/api/credit-scores', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().creditScores);
  }),

  http.get('/api/credit-requests', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getStoreState().creditRequests);
  }),

  http.post('/api/orders', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as OrderPayload;
    const result = getStoreState().createOrder(payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data, { status: 201 });
  }),

  http.patch('/api/orders/:id', async ({ params, request }) => {
    await delay(API_DELAY_MS);
    const orderId = String(params.id);
    const payload = (await request.json()) as OrderPatchPayload;

    if (!payload.status) {
      return errorResponse('Le statut cible de la commande est obligatoire.');
    }

    switch (payload.status) {
      case 'funds_locked': {
        const result = getStoreState().lockFunds(orderId);
        if (!result.ok) {
          return errorResponse(result.error);
        }
        break;
      }
      case 'in_transit': {
        const result = getStoreState().markDeliveryInTransit(orderId);
        if (!result.ok) {
          return errorResponse(result.error);
        }
        break;
      }
      case 'delivered': {
        const result = getStoreState().confirmDelivery(orderId);
        if (!result.ok) {
          return errorResponse(result.error);
        }
        break;
      }
      case 'completed': {
        const result = getStoreState().releaseFunds(orderId);
        if (!result.ok) {
          return errorResponse(result.error);
        }
        break;
      }
      default:
        return errorResponse('Ce statut de commande n’est pas pris en charge par cette API mock.');
    }

    const order = getStoreState().orders.find((item) => item.id === orderId);
    return HttpResponse.json(order);
  }),

  http.post('/api/payments/simulate', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as { orderId: string };
    const result = getStoreState().simulatePayment(payload.orderId);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data);
  }),

  http.post('/api/escrow/release', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as { orderId: string };
    const result = getStoreState().releaseFunds(payload.orderId);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data);
  }),

  http.post('/api/delivery/confirm', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as { orderId: string };
    const result = getStoreState().confirmDelivery(payload.orderId);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(getLatestDeliveryForOrder(payload.orderId));
  }),

  http.post('/api/credit-score/recalculate', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as { producerId: string };
    const result = getStoreState().recalculateCreditScore(payload.producerId);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data);
  }),

  http.post('/api/credit-requests', async ({ request }) => {
    await delay(API_DELAY_MS);
    const payload = (await request.json()) as CreditRequestPayload;
    const result = getStoreState().createCreditRequest(payload);

    if (!result.ok) {
      return errorResponse(result.error);
    }

    return HttpResponse.json(result.data, { status: 201 });
  }),

  http.get('/api/admin/stats', async () => {
    await delay(API_DELAY_MS);
    return HttpResponse.json(getAdminStats(getStoreState()));
  }),
];
