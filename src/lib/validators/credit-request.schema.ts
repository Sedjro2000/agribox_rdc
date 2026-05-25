import { z } from 'zod';

export function createCreditRequestSchema(minAmountFc: number, maxAmountFc: number) {
  return z.object({
    amountFc: z
      .number()
      .int('Le montant doit être un nombre entier.')
      .positive('Le montant du crédit doit être supérieur à 0.')
      .min(
        minAmountFc,
        `Le montant demandé doit être d'au moins ${minAmountFc.toLocaleString('fr-FR')} FC.`,
      )
      .max(
        maxAmountFc,
        `Le montant demandé ne peut pas dépasser ${maxAmountFc.toLocaleString('fr-FR')} FC.`,
      ),
    purpose: z
      .string()
      .trim()
      .min(1, "L'objet de la demande de crédit est obligatoire."),
  });
}

export type CreditRequestFormValues = {
  amountFc: number;
  purpose: string;
};
