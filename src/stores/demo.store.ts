import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  DEMO_STORE_STORAGE_KEY,
  getFreshDemoSeedState,
} from '@/lib/storage/demo-storage';
import { calculateCreditScore, getCreditEligibility } from '@/features/credit-score/credit-score.service';
import { getOfferAvailableQuantity } from '@/features/offers/offer.selectors';
import { getProducerAvailableStock, getProducerTotalDeclaredStock } from '@/features/harvests/harvest.selectors';
import { getOrderTotalAmount } from '@/features/orders/order.selectors';
import type { DemoSeedState } from '@/lib/seed/demo-data';
import type {
  CreditRequest,
  CreditScore,
  Delivery,
  DeliveryStatus,
  DemoUser,
  EscrowTransaction,
  Offer,
  OfferStatus,
  Order,
  OrderStatus,
  Producer,
} from '@/types/agribox.types';

type ActionResult<T = void> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

type DeclareHarvestInput = {
  producerId: string;
  productType: 'maize';
  quantityBags: number;
  bagWeightKg: number;
  harvestedAt: string;
  fieldName: string;
  location: string;
  status?: 'declared' | 'verified' | 'archived';
};

type UpdateHarvestInput = Partial<Omit<DeclareHarvestInput, 'producerId' | 'productType'>> & {
  quantityBags?: number;
};

type CreateOfferInput = {
  producerId: string;
  harvestId: string;
  productType: 'maize';
  unitPriceFc: number;
  quantityBags: number;
  location: string;
  status?: OfferStatus;
};

type UpdateOfferInput = Partial<Omit<CreateOfferInput, 'producerId' | 'harvestId' | 'productType'>> & {
  unitPriceFc?: number;
  quantityBags?: number;
};

type CreateOrderInput = {
  offerId: string;
  buyerId: string;
  quantityBags: number;
};

type CreateCreditRequestInput = {
  producerId: string;
  amountFc: number;
  purpose: string;
};

type DemoStoreState = DemoSeedState & {
  setActiveUser: (userId: string) => ActionResult<DemoUser>;
  declareHarvest: (input: DeclareHarvestInput) => ActionResult;
  updateHarvest: (harvestId: string, updates: UpdateHarvestInput) => ActionResult;
  deleteHarvest: (harvestId: string) => ActionResult;
  createOffer: (input: CreateOfferInput) => ActionResult<Offer>;
  updateOffer: (offerId: string, updates: UpdateOfferInput) => ActionResult<Offer>;
  closeOffer: (offerId: string) => ActionResult<Offer>;
  createOrder: (input: CreateOrderInput) => ActionResult<Order>;
  simulatePayment: (orderId: string) => ActionResult<EscrowTransaction>;
  lockFunds: (orderId: string) => ActionResult<EscrowTransaction>;
  markDeliveryInTransit: (orderId: string) => ActionResult<Delivery>;
  confirmDelivery: (orderId: string) => ActionResult<Delivery>;
  releaseFunds: (orderId: string) => ActionResult<EscrowTransaction>;
  recalculateCreditScore: (producerId: string) => ActionResult<CreditScore>;
  createCreditRequest: (input: CreateCreditRequestInput) => ActionResult<CreditRequest>;
  resetDemo: () => void;
};

function createEntityId(prefix: string) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function upsertOrderStatus(orders: Order[], orderId: string, status: OrderStatus) {
  return orders.map((order) => (order.id === orderId ? { ...order, status } : order));
}

function upsertDeliveryStatus(
  deliveries: Delivery[],
  orderId: string,
  status: DeliveryStatus,
  overrides?: Partial<Delivery>,
) {
  const timestamp = new Date().toISOString();
  const existing = deliveries.find((delivery) => delivery.orderId === orderId);

  if (!existing) {
    return [
      ...deliveries,
      {
        id: createEntityId('delivery'),
        orderId,
        producerId: overrides?.producerId ?? '',
        buyerId: overrides?.buyerId ?? '',
        status,
        updatedAt: timestamp,
        confirmedAt: status === 'confirmed' ? timestamp : undefined,
      },
    ];
  }

  return deliveries.map((delivery) =>
    delivery.orderId === orderId
      ? {
          ...delivery,
          ...overrides,
          status,
          updatedAt: timestamp,
          confirmedAt: status === 'confirmed' ? timestamp : delivery.confirmedAt,
        }
      : delivery,
  );
}

function ensureProducer(state: DemoSeedState, producerId: string) {
  return state.users.find(
    (user): user is Producer => user.id === producerId && user.role === 'producer',
  );
}

function ensureBuyer(state: DemoSeedState, buyerId: string) {
  return state.users.find((user) => user.id === buyerId && user.role === 'buyer');
}

function isActiveOfferStatus(status: OfferStatus) {
  return status === 'draft' || status === 'published' || status === 'sold_out';
}

function resolveOfferStatus(baseStatus: OfferStatus, availableQuantity: number): OfferStatus {
  if (baseStatus === 'closed') {
    return 'closed';
  }

  if (baseStatus === 'draft') {
    return 'draft';
  }

  if (availableQuantity <= 0) {
    return 'sold_out';
  }

  return 'published';
}

export const useDemoStore = create<DemoStoreState>()(
  persist(
    (set, get) => ({
      ...getFreshDemoSeedState(),

      setActiveUser: (userId) => {
        const user = get().users.find((item) => item.id === userId);

        if (!user) {
          return { ok: false, error: 'Utilisateur introuvable.' };
        }

        set({ activeUserId: userId });
        return { ok: true, data: user };
      },

      declareHarvest: (input) => {
        if (input.quantityBags <= 0) {
          return { ok: false, error: 'La quantité de récolte doit être supérieure à 0.' };
        }

        if (!ensureProducer(get(), input.producerId)) {
          return { ok: false, error: 'Producteur introuvable.' };
        }

        set((state) => ({
          harvests: [
            ...state.harvests,
            {
              id: createEntityId('harvest'),
              producerId: input.producerId,
              productType: input.productType,
              quantityBags: input.quantityBags,
              bagWeightKg: input.bagWeightKg,
              harvestedAt: input.harvestedAt,
              fieldName: input.fieldName,
              location: input.location,
              status: input.status ?? 'declared',
            },
          ],
        }));

        return { ok: true };
      },

      updateHarvest: (harvestId, updates) => {
        const state = get();
        const harvest = state.harvests.find((item) => item.id === harvestId);

        if (!harvest) {
          return { ok: false, error: 'Récolte introuvable.' };
        }

        if (updates.quantityBags !== undefined && updates.quantityBags <= 0) {
          return { ok: false, error: 'La quantité de récolte doit être supérieure à 0.' };
        }

        const reserved =
          getProducerTotalDeclaredStock(state, harvest.producerId) -
          getProducerAvailableStock(state, harvest.producerId);
        const otherDeclaredStock =
          getProducerTotalDeclaredStock(state, harvest.producerId) - harvest.quantityBags;
        const nextQuantity = updates.quantityBags ?? harvest.quantityBags;

        if (otherDeclaredStock + nextQuantity < reserved) {
          return {
            ok: false,
            error: 'Impossible de réduire la récolte sous le stock déjà engagé dans des commandes.',
          };
        }

        set({
          harvests: state.harvests.map((item) =>
            item.id === harvestId ? { ...item, ...updates } : item,
          ),
        });

        return { ok: true };
      },

      deleteHarvest: (harvestId) => {
        const state = get();
        const harvest = state.harvests.find((item) => item.id === harvestId);

        if (!harvest) {
          return { ok: false, error: 'Récolte introuvable.' };
        }

        const hasOffer = state.offers.some(
          (offer) => offer.harvestId === harvestId && offer.status !== 'closed',
        );

        if (hasOffer) {
          return {
            ok: false,
            error: "Impossible de supprimer une récolte liée à une offre encore active.",
          };
        }

        set({
          harvests: state.harvests.filter((item) => item.id !== harvestId),
        });

        return { ok: true };
      },

      createOffer: (input) => {
        const state = get();
        const harvest = state.harvests.find((item) => item.id === input.harvestId);

        if (!harvest) {
          return { ok: false, error: 'Récolte source introuvable.' };
        }

        if (harvest.producerId !== input.producerId) {
          return {
            ok: false,
            error: 'La récolte sélectionnée ne correspond pas au producteur indiqué.',
          };
        }

        if (input.quantityBags <= 0) {
          return { ok: false, error: "La quantité de l'offre doit être supérieure à 0." };
        }

        if (input.unitPriceFc <= 0) {
          return { ok: false, error: 'Le prix unitaire doit être supérieur à 0.' };
        }

        const existingOffer = state.offers.find(
          (offer) =>
            offer.producerId === input.producerId &&
            offer.productType === input.productType &&
            isActiveOfferStatus(offer.status),
        );

        if (existingOffer) {
          const reservedForOffer =
            existingOffer.quantityBags - getOfferAvailableQuantity(state, existingOffer.id);

          if (input.quantityBags < reservedForOffer) {
            return {
              ok: false,
              error: "Impossible de réduire l'offre sous la quantité déjà commandée.",
            };
          }

          const availableWithoutThisOffer =
            getProducerAvailableStock(state, existingOffer.producerId) +
            existingOffer.quantityBags -
            reservedForOffer;

          if (input.quantityBags > availableWithoutThisOffer) {
            return {
              ok: false,
              error: "La quantité de l'offre dépasse le stock réellement disponible.",
            };
          }

          const nextOffer: Offer = {
            ...existingOffer,
            harvestId: input.harvestId,
            unitPriceFc: input.unitPriceFc,
            quantityBags: input.quantityBags,
            status: resolveOfferStatus(input.status ?? existingOffer.status, input.quantityBags - reservedForOffer),
            location: input.location,
            publishedAt: new Date().toISOString(),
          };

          set({
            offers: state.offers.map((item) => (item.id === existingOffer.id ? nextOffer : item)),
          });

          return { ok: true, data: nextOffer };
        }

        const availableStock = getProducerAvailableStock(state, input.producerId);

        if (input.quantityBags > availableStock) {
          return {
            ok: false,
            error: 'La quantité proposée dépasse le stock disponible du producteur.',
          };
        }

        const offer: Offer = {
          id: createEntityId('offer'),
          producerId: input.producerId,
          harvestId: input.harvestId,
          productType: input.productType,
          unitPriceFc: input.unitPriceFc,
          quantityBags: input.quantityBags,
          status: input.status ?? 'published',
          publishedAt: new Date().toISOString(),
          location: input.location,
        };

        set({
          offers: [...state.offers, offer],
        });

        return { ok: true, data: offer };
      },

      updateOffer: (offerId, updates) => {
        const state = get();
        const offer = state.offers.find((item) => item.id === offerId);

        if (!offer) {
          return { ok: false, error: 'Offre introuvable.' };
        }

        if (updates.quantityBags !== undefined && updates.quantityBags <= 0) {
          return { ok: false, error: "La quantité de l'offre doit être supérieure à 0." };
        }

        if (updates.unitPriceFc !== undefined && updates.unitPriceFc <= 0) {
          return { ok: false, error: 'Le prix unitaire doit être supérieur à 0.' };
        }

        const reservedForOffer = offer.quantityBags - getOfferAvailableQuantity(state, offerId);
        const nextQuantity = updates.quantityBags ?? offer.quantityBags;

        if (nextQuantity < reservedForOffer) {
          return {
            ok: false,
            error: "Impossible de réduire l'offre sous la quantité déjà commandée.",
          };
        }

        const availableWithoutThisOffer =
          getProducerAvailableStock(state, offer.producerId) + offer.quantityBags - reservedForOffer;

        if (nextQuantity > availableWithoutThisOffer) {
          return {
            ok: false,
            error: "La quantité de l'offre dépasse le stock réellement disponible.",
          };
        }

        const nextOffer = { ...offer, ...updates };
        const nextAvailableQuantity = nextQuantity - reservedForOffer;
        const nextStatus = resolveOfferStatus(
          updates.status ?? offer.status,
          nextAvailableQuantity,
        );

        set({
          offers: state.offers.map((item) =>
            item.id === offerId ? { ...nextOffer, status: nextStatus } : item,
          ),
        });

        return { ok: true, data: { ...nextOffer, status: nextStatus } };
      },

      closeOffer: (offerId) => {
        const state = get();
        const offer = state.offers.find((item) => item.id === offerId);

        if (!offer) {
          return { ok: false, error: 'Offre introuvable.' };
        }

        const nextOffer = { ...offer, status: 'closed' as const };

        set({
          offers: state.offers.map((item) => (item.id === offerId ? nextOffer : item)),
        });

        return { ok: true, data: nextOffer };
      },

      createOrder: (input) => {
        const state = get();
        const offer = state.offers.find((item) => item.id === input.offerId);

        if (!offer) {
          return { ok: false, error: 'Offre introuvable.' };
        }

        if (offer.status !== 'published') {
          return { ok: false, error: "L'offre n'est pas disponible à la commande." };
        }

        if (input.buyerId === offer.producerId) {
          return {
            ok: false,
            error: "Un producteur ne peut pas acheter sa propre offre.",
          };
        }

        if (!ensureBuyer(state, input.buyerId)) {
          return { ok: false, error: 'Acheteur introuvable.' };
        }

        if (input.quantityBags <= 0) {
          return { ok: false, error: 'La quantité de commande doit être supérieure à 0.' };
        }

        const availableQuantity = getOfferAvailableQuantity(state, input.offerId);

        if (input.quantityBags > availableQuantity) {
          return {
            ok: false,
            error: "La quantité demandée dépasse la disponibilité réelle de l'offre.",
          };
        }

        const order: Order = {
          id: createEntityId('order'),
          offerId: offer.id,
          producerId: offer.producerId,
          buyerId: input.buyerId,
          productType: offer.productType,
          quantityBags: input.quantityBags,
          unitPriceFc: offer.unitPriceFc,
          currency: 'FC',
          totalAmountFc: getOrderTotalAmount(input.quantityBags, offer.unitPriceFc),
          status: 'pending_payment',
          createdAt: new Date().toISOString(),
        };

        const remainingQuantity = availableQuantity - input.quantityBags;
        const nextOfferStatus = resolveOfferStatus(offer.status, remainingQuantity);

        set({
          orders: [...state.orders, order],
          offers: state.offers.map((item) =>
            item.id === offer.id ? { ...item, status: nextOfferStatus } : item,
          ),
        });

        return { ok: true, data: order };
      },

      simulatePayment: (orderId) => {
        return get().lockFunds(orderId);
      },

      lockFunds: (orderId) => {
        const state = get();
        const order = state.orders.find((item) => item.id === orderId);

        if (!order) {
          return { ok: false, error: 'Commande introuvable.' };
        }

        if (order.status !== 'pending_payment' && order.status !== 'draft') {
          return {
            ok: false,
            error: 'Le paiement ne peut être simulé que pour une commande en attente.',
          };
        }

        const existingEscrow = state.escrowTransactions.find((item) => item.orderId === orderId);
        const timestamp = new Date().toISOString();

        const escrow: EscrowTransaction =
          existingEscrow ?? {
            id: createEntityId('escrow'),
            orderId: order.id,
            amountFc: order.totalAmountFc,
            currency: order.currency,
            status: 'locked',
            lockedAt: timestamp,
          };

        set({
          orders: upsertOrderStatus(state.orders, orderId, 'funds_locked'),
          escrowTransactions: existingEscrow
            ? state.escrowTransactions.map((item) =>
                item.orderId === orderId ? { ...item, status: 'locked', lockedAt: timestamp } : item,
              )
            : [...state.escrowTransactions, escrow],
          deliveries: upsertDeliveryStatus(state.deliveries, orderId, 'pending', {
            producerId: order.producerId,
            buyerId: order.buyerId,
          }),
        });

        return { ok: true, data: { ...escrow, status: 'locked', lockedAt: timestamp } };
      },

      markDeliveryInTransit: (orderId) => {
        const state = get();
        const order = state.orders.find((item) => item.id === orderId);
        const escrow = state.escrowTransactions.find((item) => item.orderId === orderId);

        if (!order) {
          return { ok: false, error: 'Commande introuvable.' };
        }

        if (order.status !== 'funds_locked') {
          return {
            ok: false,
            error: 'La livraison ne peut passer en transit que si les fonds sont bloqués.',
          };
        }

        if (!escrow || escrow.status !== 'locked') {
          return {
            ok: false,
            error: 'Aucun escrow verrouillé associé à cette commande.',
          };
        }

        const nextDeliveries = upsertDeliveryStatus(state.deliveries, orderId, 'in_transit', {
          producerId: order.producerId,
          buyerId: order.buyerId,
        });
        const delivery = nextDeliveries.find((item) => item.orderId === orderId)!;

        set({
          orders: upsertOrderStatus(state.orders, orderId, 'in_transit'),
          deliveries: nextDeliveries,
        });

        return { ok: true, data: delivery };
      },

      confirmDelivery: (orderId) => {
        const state = get();
        const order = state.orders.find((item) => item.id === orderId);
        const delivery = state.deliveries.find((item) => item.orderId === orderId);

        if (!order) {
          return { ok: false, error: 'Commande introuvable.' };
        }

        if (!delivery || delivery.status !== 'in_transit') {
          return {
            ok: false,
            error: "La livraison doit être en transit avant d'être confirmée.",
          };
        }

        const nextDeliveries = upsertDeliveryStatus(state.deliveries, orderId, 'confirmed');
        const nextDelivery = nextDeliveries.find((item) => item.orderId === orderId)!;

        set({
          orders: upsertOrderStatus(state.orders, orderId, 'delivered'),
          deliveries: nextDeliveries,
        });

        return { ok: true, data: nextDelivery };
      },

      releaseFunds: (orderId) => {
        const state = get();
        const order = state.orders.find((item) => item.id === orderId);
        const delivery = state.deliveries.find((item) => item.orderId === orderId);
        const escrow = state.escrowTransactions.find((item) => item.orderId === orderId);

        if (!order) {
          return { ok: false, error: 'Commande introuvable.' };
        }

        if (!delivery || delivery.status !== 'confirmed') {
          return {
            ok: false,
            error: 'Impossible de libérer les fonds sans livraison confirmée.',
          };
        }

        if (!escrow || escrow.status !== 'locked') {
          return {
            ok: false,
            error: 'Impossible de libérer des fonds qui ne sont pas actuellement bloqués.',
          };
        }

        const releasedAt = new Date().toISOString();
        const nextEscrow = { ...escrow, status: 'released' as const, releasedAt };
        const nextOrders = upsertOrderStatus(state.orders, orderId, 'completed');
        const nextEscrows = state.escrowTransactions.map((item) =>
          item.orderId === orderId ? nextEscrow : item,
        );

        set({
          orders: nextOrders,
          escrowTransactions: nextEscrows,
        });

        get().recalculateCreditScore(order.producerId);

        return { ok: true, data: nextEscrow };
      },

      recalculateCreditScore: (producerId) => {
        const state = get();
        const producer = ensureProducer(state, producerId);

        if (!producer) {
          return { ok: false, error: 'Producteur introuvable.' };
        }

        const nextScorePayload = calculateCreditScore(state, producerId);
        const existingScore = state.creditScores.find((item) => item.producerId === producerId);
        const nextScore: CreditScore = existingScore
          ? {
              ...existingScore,
              ...nextScorePayload,
              updatedAt: new Date().toISOString(),
            }
          : {
              id: createEntityId('credit-score'),
              producerId,
              ...nextScorePayload,
              updatedAt: new Date().toISOString(),
            };

        set({
          creditScores: existingScore
            ? state.creditScores.map((item) => (item.producerId === producerId ? nextScore : item))
            : [...state.creditScores, nextScore],
        });

        return { ok: true, data: nextScore };
      },

      createCreditRequest: (input) => {
        const state = get();
        const producer = ensureProducer(state, input.producerId);

        if (!producer) {
          return { ok: false, error: 'Producteur introuvable.' };
        }

        if (input.amountFc <= 0) {
          return { ok: false, error: 'Le montant du crédit doit être supérieur à 0.' };
        }

        if (!input.purpose.trim()) {
          return { ok: false, error: "L'objet de la demande de crédit est obligatoire." };
        }

        const recalculationResult = get().recalculateCreditScore(input.producerId);
        const scoreRecord =
          state.creditScores.find((item) => item.producerId === input.producerId) ??
          (recalculationResult.ok ? recalculationResult.data : undefined);

        if (!scoreRecord) {
          return { ok: false, error: 'Score de crédit indisponible.' };
        }

        const eligibility = getCreditEligibility(state, input.producerId);

        if (!scoreRecord.eligibleForCredit || !eligibility.eligible) {
          return {
            ok: false,
            error: 'Le producteur ne remplit pas encore les conditions pour demander un crédit.',
          };
        }

        const recommendedMinFc = 300000;
        const recommendedMaxFc = 800000;

        if (input.amountFc < recommendedMinFc || input.amountFc > recommendedMaxFc) {
          return {
            ok: false,
            error: 'Le montant demandé doit rester dans la fourchette autorisée pour ce profil.',
          };
        }

        const request: CreditRequest = {
          id: createEntityId('credit-request'),
          producerId: input.producerId,
          amountFc: input.amountFc,
          currency: 'FC',
          purpose: input.purpose.trim(),
          status: 'pre_approved',
          recommendedMinFc,
          recommendedMaxFc,
          createdAt: new Date().toISOString(),
        };

        set({
          creditRequests: [...state.creditRequests, request],
        });

        return { ok: true, data: request };
      },

      resetDemo: () => {
        set(getFreshDemoSeedState());
      },
    }),
    {
      name: DEMO_STORE_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
