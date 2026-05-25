import type { ProductType } from '@/types/agribox.types';

export const DEFAULT_CREDIT_PURPOSE = "Achat d'intrants agricoles";
export const DEFAULT_CREDIT_RANGE = {
  minFc: 300000,
  maxFc: 800000,
} as const;
export const MARKET_REFERENCE_PRICES_FC = {
  local: 42000,
  provincial: 47000,
} as const;

export function getProductLabel(productType: ProductType) {
  switch (productType) {
    case 'maize':
      return 'Maïs';
    default:
      return 'Produit';
  }
}

export function getProducerRoleLabel(productType: ProductType) {
  return `Producteur de ${getProductLabel(productType).toLowerCase()}`;
}

export function getCurrencyLabel() {
  return 'Francs congolais';
}

export function getUnitPriceLabel() {
  return 'FC / sac';
}

export function formatCurrencyFc(value: number) {
  return value.toLocaleString('fr-FR');
}

export function formatCreditRangeLabel(minFc: number, maxFc: number) {
  return `${formatCurrencyFc(minFc)} - ${formatCurrencyFc(maxFc)} FC`;
}
