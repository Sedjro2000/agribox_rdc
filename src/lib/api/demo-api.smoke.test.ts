import { beforeEach, describe, expect, test } from 'vitest';

import { getAdminStats } from '@/features/admin/admin.selectors';
import { getProducerAvailableStock } from '@/features/harvests/harvest.selectors';
import { getSellerOrders } from '@/features/orders/order.selectors';
import {
  getBuyerMarketplaceOffers,
  getBuyerMarketplaceVisibleOffers,
  getOfferAvailableQuantity,
  getSellerOffers,
} from '@/features/offers/offer.selectors';
import { demoApi } from '@/lib/api/demo-api';
import { DEMO_IDS } from '@/lib/seed/demo-data';
import { useDemoStore } from '@/stores/demo.store';

function unwrapResult<T>(result: { ok: true; data?: T } | { ok: false; error: string }): T {
  if (!result.ok || result.data === undefined) {
    throw new Error(result.ok ? 'Résultat API sans données.' : result.error);
  }

  return result.data;
}

describe('AgriBox demo smoke flow', () => {
  beforeEach(() => {
    demoApi.resetDemo();
  });

  test('completes the Jean -> Marie -> Escrow -> Credit scenario', async () => {
    const harvestResult = await demoApi.declareHarvest({
      producerId: DEMO_IDS.producerJean,
      productType: 'maize',
      quantityBags: 100,
      bagWeightKg: 50,
      harvestedAt: '2026-05-25T08:00:00.000Z',
      fieldName: 'Champ Maïs 1',
      location: 'Kalemie, RDC',
      status: 'verified',
    });

    expect(harvestResult.ok).toBe(true);

    const harvestsResult = await demoApi.getHarvests();
    expect(harvestsResult.ok).toBe(true);
    const harvests = unwrapResult(harvestsResult);
    expect(harvests).toHaveLength(2);

    const latestHarvest = harvests.at(-1);
    expect(latestHarvest?.producerId).toBe(DEMO_IDS.producerJean);

    const offerResult = await demoApi.createOffer({
      producerId: DEMO_IDS.producerJean,
      harvestId: latestHarvest!.id,
      productType: 'maize',
      unitPriceFc: 45000,
      quantityBags: 100,
      location: 'Kalemie, RDC',
      status: 'published',
    });

    expect(offerResult.ok).toBe(true);

    const offersResult = await demoApi.getOffers();
    expect(offersResult.ok).toBe(true);
    const offers = unwrapResult(offersResult);
    expect(offers).toHaveLength(1);

    const createdOffer = unwrapResult(offerResult);
    expect(createdOffer?.quantityBags).toBe(100);
    expect(createdOffer?.id).toBe(DEMO_IDS.offerJeanMaize);

    const orderResult = await demoApi.createOrder({
      offerId: createdOffer!.id,
      buyerId: DEMO_IDS.buyerMarie,
      quantityBags: 30,
    });

    expect(orderResult.ok).toBe(true);
    const order = unwrapResult(orderResult);
    expect(order.totalAmountFc).toBe(1_350_000);

    const orderId = order.id;

    const paymentResult = await demoApi.simulatePayment(orderId);
    expect(paymentResult.ok).toBe(true);
    expect(unwrapResult(paymentResult).status).toBe('locked');

    const transitResult = await demoApi.markDeliveryInTransit(orderId);
    expect(transitResult.ok).toBe(true);

    const deliveryResult = await demoApi.confirmDelivery(orderId);
    expect(deliveryResult.ok).toBe(true);
    expect(unwrapResult(deliveryResult).status).toBe('confirmed');

    const releaseResult = await demoApi.releaseFunds(orderId);
    expect(releaseResult.ok).toBe(true);
    expect(unwrapResult(releaseResult).status).toBe('released');

    const creditRequestResult = await demoApi.createCreditRequest({
      producerId: DEMO_IDS.producerJean,
      amountFc: 500000,
      purpose: "Achat d'intrants agricoles",
    });

    expect(creditRequestResult.ok).toBe(true);
    expect(unwrapResult(creditRequestResult).status).toBe('pre_approved');

    const ordersResult = await demoApi.getOrders();
    expect(ordersResult.ok).toBe(true);
    const orders = unwrapResult(ordersResult);
    expect(orders).toHaveLength(1);
    expect(orders[0]?.status).toBe('completed');

    const finalState = useDemoStore.getState();
    const creditScore = finalState.creditScores.find(
      (item) => item.producerId === DEMO_IDS.producerJean,
    );

    expect(getProducerAvailableStock(finalState, DEMO_IDS.producerJean)).toBe(170);
    expect(creditScore?.eligibleForCredit).toBe(true);
    expect(creditScore?.score).toBeGreaterThanOrEqual(60);
    expect(finalState.escrowTransactions).toHaveLength(1);
    expect(finalState.deliveries).toHaveLength(1);
    expect(finalState.creditRequests).toHaveLength(1);

    const adminStats = getAdminStats(finalState);
    expect(adminStats.declaredStockBags).toBe(200);
    expect(adminStats.ordersCount).toBe(1);
    expect(adminStats.escrowReleasedAmountFc).toBe(1_350_000);
    expect(adminStats.creditRequestsCount).toBe(1);
  });

  test('prevents Jean from buying his own offer', async () => {
    const result = await demoApi.createOrder({
      offerId: DEMO_IDS.offerJeanMaize,
      buyerId: DEMO_IDS.producerJean,
      quantityBags: 5,
    });

    expect(result.ok).toBe(false);
    expect(result).toMatchObject({
      ok: false,
      error: "Un producteur ne peut pas acheter sa propre offre.",
    });
  });

  test("shows Marie's order in Jean's received orders", async () => {
    const orderResult = await demoApi.createOrder({
      offerId: DEMO_IDS.offerJeanMaize,
      buyerId: DEMO_IDS.buyerMarie,
      quantityBags: 12,
    });

    expect(orderResult.ok).toBe(true);

    const farmerOrdersResult = await demoApi.getFarmerOrders(DEMO_IDS.producerJean);
    expect(farmerOrdersResult.ok).toBe(true);
    expect(unwrapResult(farmerOrdersResult)).toHaveLength(1);

    const sellerOrders = getSellerOrders(useDemoStore.getState(), DEMO_IDS.producerJean);
    expect(sellerOrders).toHaveLength(1);
    expect(sellerOrders[0]).toMatchObject({
      buyerId: DEMO_IDS.buyerMarie,
      offerId: DEMO_IDS.offerJeanMaize,
      quantityBags: 12,
      producerId: DEMO_IDS.producerJean,
    });
  });

  test('updates Jean active maize offer instead of creating a duplicate', async () => {
    const initialOffersResult = await demoApi.getFarmerOffers(DEMO_IDS.producerJean);
    expect(initialOffersResult.ok).toBe(true);
    expect(unwrapResult(initialOffersResult)).toHaveLength(1);

    const updateResult = await demoApi.createOffer({
      producerId: DEMO_IDS.producerJean,
      harvestId: DEMO_IDS.harvestJeanMaize,
      productType: 'maize',
      unitPriceFc: 47000,
      quantityBags: 15,
      location: 'Kalemie, RDC',
      status: 'published',
    });

    expect(updateResult.ok).toBe(true);
    expect(unwrapResult(updateResult)).toMatchObject({
      id: DEMO_IDS.offerJeanMaize,
      quantityBags: 15,
      unitPriceFc: 47000,
      producerId: DEMO_IDS.producerJean,
    });

    const farmerOffersResult = await demoApi.getFarmerOffers(DEMO_IDS.producerJean);
    expect(farmerOffersResult.ok).toBe(true);
    expect(unwrapResult(farmerOffersResult)).toHaveLength(1);

    const storeOffers = useDemoStore
      .getState()
      .offers.filter((offer) => offer.producerId === DEMO_IDS.producerJean && offer.status === 'published');

    expect(storeOffers).toHaveLength(1);
    expect(storeOffers[0]).toMatchObject({
      id: DEMO_IDS.offerJeanMaize,
      quantityBags: 15,
      unitPriceFc: 47000,
    });
  });

  test('keeps Jean offer visible after a partial sale and updates available quantity', async () => {
    const orderResult = await demoApi.createOrder({
      offerId: DEMO_IDS.offerJeanMaize,
      buyerId: DEMO_IDS.buyerMarie,
      quantityBags: 25,
    });

    expect(orderResult.ok).toBe(true);

    const state = useDemoStore.getState();
    const sellerOffers = getSellerOffers(state, DEMO_IDS.producerJean);

    expect(sellerOffers).toHaveLength(1);
    expect(sellerOffers[0]).toMatchObject({
      id: DEMO_IDS.offerJeanMaize,
      status: 'published',
      quantityBags: 100,
    });
    expect(getOfferAvailableQuantity(state, DEMO_IDS.offerJeanMaize)).toBe(75);
  });

  test('marks Jean offer as sold out instead of removing it when stock reaches zero', async () => {
    const orderResult = await demoApi.createOrder({
      offerId: DEMO_IDS.offerJeanMaize,
      buyerId: DEMO_IDS.buyerMarie,
      quantityBags: 100,
    });

    expect(orderResult.ok).toBe(true);

    const state = useDemoStore.getState();
    const sellerOffers = getSellerOffers(state, DEMO_IDS.producerJean);

    expect(sellerOffers).toHaveLength(1);
    expect(sellerOffers[0]).toMatchObject({
      id: DEMO_IDS.offerJeanMaize,
      status: 'sold_out',
      quantityBags: 100,
    });
    expect(getOfferAvailableQuantity(state, DEMO_IDS.offerJeanMaize)).toBe(0);
    expect(getBuyerMarketplaceOffers(state, DEMO_IDS.buyerMarie)).toHaveLength(0);
    expect(getBuyerMarketplaceVisibleOffers(state, DEMO_IDS.buyerMarie)).toHaveLength(1);
  });
});
