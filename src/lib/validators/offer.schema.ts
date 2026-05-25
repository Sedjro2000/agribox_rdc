import { z } from 'zod';

export function createOfferSchema(maxAvailableQuantity: number) {
  return z.object({
    unitPriceFc: z
      .number()
      .int('Le prix doit être un nombre entier.')
      .positive('Le prix unitaire doit être supérieur à 0.'),
    quantityBags: z
      .number()
      .int('La quantité doit être un nombre entier.')
      .positive("La quantité de l'offre doit être supérieure à 0.")
      .max(
        Math.max(maxAvailableQuantity, 1),
        `La quantité de l'offre ne peut pas dépasser ${maxAvailableQuantity} sacs.`,
      ),
  });
}

export type OfferFormValues = {
  unitPriceFc: number;
  quantityBags: number;
};
