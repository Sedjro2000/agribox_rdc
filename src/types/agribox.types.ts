export type UserRole = 'producer' | 'buyer' | 'admin';

export type ProductType = 'maize';

export type CurrencyCode = 'FC';

export type HarvestStatus = 'declared' | 'verified' | 'archived';

export type OfferStatus = 'draft' | 'published' | 'closed' | 'sold_out';

export type OrderStatus =
  | 'draft'
  | 'pending_payment'
  | 'funds_locked'
  | 'in_transit'
  | 'delivered'
  | 'completed'
  | 'cancelled';

export type EscrowStatus = 'pending' | 'locked' | 'released' | 'cancelled';

export type DeliveryStatus = 'pending' | 'in_transit' | 'confirmed';

export type CreditRequestStatus =
  | 'draft'
  | 'submitted'
  | 'pre_approved'
  | 'approved'
  | 'rejected';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  location: string;
  isDemoProfile: boolean;
}

export interface Producer extends User {
  role: 'producer';
  mainProduct: ProductType;
  fieldName: string;
  fieldSizeHectares: number;
  bagWeightKg: number;
  verificationStatus: 'verified' | 'pending';
}

export interface Buyer extends User {
  role: 'buyer';
  buyerType: 'wholesaler' | 'retailer' | 'institution';
}

export interface Admin extends User {
  role: 'admin';
  scope: 'platform';
}

export type DemoUser = Producer | Buyer | Admin;

export interface Harvest {
  id: string;
  producerId: string;
  productType: ProductType;
  quantityBags: number;
  bagWeightKg: number;
  harvestedAt: string;
  fieldName: string;
  location: string;
  status: HarvestStatus;
}

export interface Offer {
  id: string;
  producerId: string;
  harvestId: string;
  productType: ProductType;
  unitPriceFc: number;
  quantityBags: number;
  status: OfferStatus;
  publishedAt?: string;
  location: string;
}

export interface Order {
  id: string;
  offerId: string;
  producerId: string;
  buyerId: string;
  productType: ProductType;
  quantityBags: number;
  unitPriceFc: number;
  currency: CurrencyCode;
  totalAmountFc: number;
  status: OrderStatus;
  createdAt: string;
}

export interface EscrowTransaction {
  id: string;
  orderId: string;
  amountFc: number;
  currency: CurrencyCode;
  status: EscrowStatus;
  lockedAt?: string;
  releasedAt?: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  producerId: string;
  buyerId: string;
  status: DeliveryStatus;
  updatedAt: string;
  confirmedAt?: string;
}

export interface CreditScoreFactors {
  productionRegularity: number;
  verifiedStock: number;
  completedTransactions: number;
  escrowReliability: number;
}

export interface CreditScore {
  id: string;
  producerId: string;
  score: number;
  maxScore: number;
  level: 'red' | 'orange' | 'green';
  eligibleForCredit: boolean;
  factors: CreditScoreFactors;
  updatedAt: string;
}

export interface CreditRequest {
  id: string;
  producerId: string;
  amountFc: number;
  currency: CurrencyCode;
  purpose: string;
  status: CreditRequestStatus;
  recommendedMinFc: number;
  recommendedMaxFc: number;
  createdAt: string;
}

export interface AdminStats {
  activeProducers: number;
  declaredStockBags: number;
  publishedOffers: number;
  ordersCount: number;
  escrowLockedAmountFc: number;
  escrowReleasedAmountFc: number;
  creditRequestsCount: number;
  averageCreditScore: number;
}

export interface SalesSummary {
  activeOffers: number;
  receivedOrders: number;
  escrowLockedAmountFc: number;
  escrowReleasedAmountFc: number;
  generatedRevenueFc: number;
}
