import type {
  Admin,
  Buyer,
  CreditRequest,
  CreditScore,
  DemoUser,
  Delivery,
  EscrowTransaction,
  Harvest,
  Offer,
  Order,
  Producer,
} from '@/types/agribox.types';

export interface DemoSeedState {
  users: DemoUser[];
  activeUserId: string;
  harvests: Harvest[];
  offers: Offer[];
  orders: Order[];
  escrowTransactions: EscrowTransaction[];
  deliveries: Delivery[];
  creditScores: CreditScore[];
  creditRequests: CreditRequest[];
}

export const DEMO_IDS = {
  producerJean: 'producer-jean-ilunga',
  buyerMarie: 'buyer-marie-k',
  adminInvestor: 'admin-investor-view',
  harvestJeanMaize: 'harvest-jean-maize-001',
  offerJeanMaize: 'offer-jean-maize-001',
  orderMarieMaize: 'order-marie-maize-001',
  escrowMarieMaize: 'escrow-marie-maize-001',
  deliveryMarieMaize: 'delivery-marie-maize-001',
  creditScoreJean: 'credit-score-jean-001',
  creditRequestJean: 'credit-request-jean-001',
} as const;

export const demoProducer: Producer = {
  id: DEMO_IDS.producerJean,
  name: 'Jean Ilunga',
  role: 'producer',
  location: 'Kalemie, RDC',
  isDemoProfile: true,
  mainProduct: 'maize',
  fieldName: 'Champ Maïs 1',
  fieldSizeHectares: 2,
  bagWeightKg: 50,
  verificationStatus: 'verified',
};

export const demoBuyer: Buyer = {
  id: DEMO_IDS.buyerMarie,
  name: 'Marie K.',
  role: 'buyer',
  location: 'Lubumbashi, RDC',
  isDemoProfile: true,
  buyerType: 'wholesaler',
};

export const demoAdmin: Admin = {
  id: DEMO_IDS.adminInvestor,
  name: 'Vue Investisseur',
  role: 'admin',
  location: 'Dashboard Analytics',
  isDemoProfile: true,
  scope: 'platform',
};

export const demoHarvest: Harvest = {
  id: DEMO_IDS.harvestJeanMaize,
  producerId: DEMO_IDS.producerJean,
  productType: 'maize',
  quantityBags: 100,
  bagWeightKg: 50,
  harvestedAt: '2026-05-10',
  fieldName: 'Champ Maïs 1',
  location: 'Kalemie, RDC',
  status: 'verified',
};

export const demoOffer: Offer = {
  id: DEMO_IDS.offerJeanMaize,
  producerId: DEMO_IDS.producerJean,
  harvestId: DEMO_IDS.harvestJeanMaize,
  productType: 'maize',
  unitPriceFc: 45000,
  quantityBags: 100,
  status: 'published',
  publishedAt: '2026-05-11T09:00:00.000Z',
  location: 'Kalemie, RDC',
};

export const demoOrder: Order = {
  id: DEMO_IDS.orderMarieMaize,
  offerId: DEMO_IDS.offerJeanMaize,
  producerId: DEMO_IDS.producerJean,
  buyerId: DEMO_IDS.buyerMarie,
  productType: 'maize',
  quantityBags: 30,
  unitPriceFc: 45000,
  currency: 'FC',
  totalAmountFc: 1350000,
  status: 'completed',
  createdAt: '2026-05-12T10:00:00.000Z',
};

export const demoEscrowTransaction: EscrowTransaction = {
  id: DEMO_IDS.escrowMarieMaize,
  orderId: DEMO_IDS.orderMarieMaize,
  amountFc: 1350000,
  currency: 'FC',
  status: 'released',
  lockedAt: '2026-05-12T10:05:00.000Z',
  releasedAt: '2026-05-14T15:30:00.000Z',
};

export const demoDelivery: Delivery = {
  id: DEMO_IDS.deliveryMarieMaize,
  orderId: DEMO_IDS.orderMarieMaize,
  producerId: DEMO_IDS.producerJean,
  buyerId: DEMO_IDS.buyerMarie,
  status: 'confirmed',
  updatedAt: '2026-05-14T15:20:00.000Z',
  confirmedAt: '2026-05-14T15:20:00.000Z',
};

export const demoCreditScore: CreditScore = {
  id: DEMO_IDS.creditScoreJean,
  producerId: DEMO_IDS.producerJean,
  score: 55,
  maxScore: 100,
  level: 'orange',
  eligibleForCredit: false,
  factors: {
    productionRegularity: 20,
    verifiedStock: 15,
    completedTransactions: 10,
    escrowReliability: 10,
  },
  updatedAt: '2026-05-10T08:00:00.000Z',
};

export const demoCreditRequest: CreditRequest = {
  id: DEMO_IDS.creditRequestJean,
  producerId: DEMO_IDS.producerJean,
  amountFc: 500000,
  currency: 'FC',
  purpose: "Achat d'intrants agricoles",
  status: 'draft',
  recommendedMinFc: 300000,
  recommendedMaxFc: 800000,
  createdAt: '2026-05-15T09:00:00.000Z',
};

export const demoUsers = [demoProducer, demoBuyer, demoAdmin] as const;

export const demoHarvests = [demoHarvest] as const;

export const demoOffers = [demoOffer] as const;

export const demoOrders = [demoOrder] as const;

export const demoEscrowTransactions = [demoEscrowTransaction] as const;

export const demoDeliveries = [demoDelivery] as const;

export const demoCreditScores = [demoCreditScore] as const;

export const demoCreditRequests = [demoCreditRequest] as const;

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export function createDemoSeedState(): DemoSeedState {
  return {
    users: clone([demoProducer, demoBuyer, demoAdmin]),
    activeUserId: DEMO_IDS.producerJean,
    harvests: clone([demoHarvest]),
    offers: clone([demoOffer]),
    orders: [],
    escrowTransactions: [],
    deliveries: [],
    creditScores: clone([demoCreditScore]),
    creditRequests: [],
  };
}
