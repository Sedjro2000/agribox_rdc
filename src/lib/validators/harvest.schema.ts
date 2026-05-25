import { z } from 'zod';

export const harvestSchema = z.object({
  quantityBags: z
    .number()
    .int('La quantité doit être un nombre entier.')
    .positive('La quantité récoltée doit être supérieure à 0.'),
});

export type HarvestFormValues = z.infer<typeof harvestSchema>;
