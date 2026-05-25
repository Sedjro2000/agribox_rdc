import { z } from 'zod';

export function createOrderSchema(maxAvailableQuantity: number) {
  return z.object({
    quantityBags: z
      .number()
      .int('La quantité doit être un nombre entier.')
      .positive('La quantité commandée doit être supérieure à 0.')
      .max(
        Math.max(maxAvailableQuantity, 1),
        `La quantité commandée ne peut pas dépasser ${maxAvailableQuantity} sacs.`,
      ),
  });
}

export type OrderFormValues = {
  quantityBags: number;
};
