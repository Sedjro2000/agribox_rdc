import { Sprout, User, Package, DollarSign, ArrowLeft, ShoppingCart } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getBuyerMarketplaceOffers, getOfferAvailableQuantity } from '@/features/offers/offer.selectors';
import { getOrderTotalAmount } from '@/features/orders/order.selectors';
import { createOrderSchema, type OrderFormValues } from '@/lib/validators/order.schema';
import { getCurrencyLabel, getProductLabel } from '@/lib/utils/agribox-display';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface OfferDetailProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  selectedOfferId?: string | null;
  onSelectOrder?: (orderId: string) => void;
}

export function OfferDetail({
  onNavigate,
  onChangeProfile,
  selectedOfferId,
  onSelectOrder,
}: OfferDetailProps) {
  const currentState = useDemoResourceState();
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOffers = (buyer ? getBuyerMarketplaceOffers(currentState, buyer.id) : [])
    .slice()
    .sort((left, right) => (right.publishedAt ?? '').localeCompare(left.publishedAt ?? ''));
  const offer =
    buyerOffers.find((item) => item.id === selectedOfferId) ??
    buyerOffers[0];
  const vendor = currentState.users.find((user) => user.id === offer?.producerId);
  const availableQuantity = offer ? getOfferAvailableQuantity(currentState, offer.id) : 0;
  const [errorMessage, setErrorMessage] = useState('');
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(createOrderSchema(availableQuantity)),
    defaultValues: {
      quantityBags: 1,
    },
  });

  useEffect(() => {
    const defaultQuantity = availableQuantity > 0 ? Math.min(30, availableQuantity) : 1;
    reset({ quantityBags: defaultQuantity });
  }, [availableQuantity, reset]);

  const quantity = watch('quantityBags');
  const parsedQuantity = Number(quantity);
  const total = offer ? getOrderTotalAmount(parsedQuantity, offer.unitPriceFc) : 0;

  const handleCreateOrder = async ({ quantityBags }: OrderFormValues) => {
    if (!offer) {
      setErrorMessage("Aucune offre active n'est disponible pour la commande.");
      return;
    }

    if (!buyer) {
      setErrorMessage('Aucune acheteuse active trouvée.');
      return;
    }

    const result = await demoApi.createOrder({
      offerId: offer.id,
      buyerId: buyer.id,
      quantityBags,
    });

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    if (result.data?.id) {
      onSelectOrder?.(result.data.id);
    }
    onNavigate?.('payment');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <BuyerHeader
        onChangeProfile={onChangeProfile}
        onNavigateMyOrders={() => onNavigate?.('buyer-orders')}
      />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('marketplace')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour au marché</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Détail de l'offre</h1>
          <p className="text-gray-600">Passez votre commande</p>
        </motion.div>

        {/* Product */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white">
                {offer ? getProductLabel(offer.productType) : 'Produit'}
              </h2>
              <p className="text-sm text-emerald-100">Produit agricole de qualité</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-xs text-emerald-100 mb-1">Stock disponible</p>
              <p className="text-xl font-semibold text-white">{availableQuantity} sacs</p>
            </div>
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-xs text-emerald-100 mb-1">Prix unitaire</p>
              <p className="text-xl font-semibold text-white">
                {offer ? `${offer.unitPriceFc.toLocaleString('fr-FR')} FC` : '0 FC'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Vendor */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-5 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100">
              <User className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Vendeur</p>
              <p className="text-lg font-semibold text-gray-900">{vendor?.name ?? 'Producteur'}</p>
              <p className="text-xs text-gray-600">Producteur à {offer?.location.split(',')[0] ?? 'RDC'}</p>
            </div>
          </div>
        </motion.div>

        {/* Quantity Selector */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <label className="block text-sm font-medium text-gray-700 mb-3">Quantité à commander</label>
          <div className="relative">
            <input
              type="number"
              min="1"
              max={Math.max(availableQuantity, 1)}
              {...register('quantityBags', { valueAsNumber: true })}
              className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-blue-300 focus:border-blue-500 focus:outline-none text-3xl font-semibold text-gray-900 transition-all"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <span className="text-xl font-medium text-gray-500">sacs</span>
            </div>
          </div>
          {errors.quantityBags ? (
            <p className="mt-3 text-sm text-red-700">{errors.quantityBags.message}</p>
          ) : null}
          <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
            <Package className="w-4 h-4" />
            <span>Maximum disponible : {availableQuantity} sacs</span>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
        >
          <h3 className="text-sm text-blue-200 mb-4">Récapitulatif de la commande</h3>

          <div className="space-y-3 mb-5">
            <div className="flex items-center justify-between text-white/80">
              <span className="text-sm">Prix unitaire</span>
              <span className="font-semibold">
                {offer ? `${offer.unitPriceFc.toLocaleString('fr-FR')} FC` : '0 FC'}
              </span>
            </div>
            <div className="flex items-center justify-between text-white/80">
              <span className="text-sm">Quantité</span>
              <span className="font-semibold">{quantity} sacs</span>
            </div>
            <div className="pt-3 border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-200">Total à payer</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">{total.toLocaleString()}</p>
                  <p className="text-sm text-blue-200">{getCurrencyLabel()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
            <div className="flex items-start gap-2">
              <DollarSign className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
              <p className="text-xs text-white/90">
                Paiement sécurisé par AgriBox Escrow. Vos fonds seront bloqués jusqu'à confirmation de livraison.
              </p>
            </div>
          </div>
        </motion.div>

        {errorMessage ? (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            onClick={handleSubmit(handleCreateOrder)}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-2xl bg-blue-500 text-white font-semibold shadow-xl shadow-blue-500/25 hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <ShoppingCart className="w-6 h-6" />
            Commander
          </button>
        </motion.div>

      </div>
    </div>
  );
}
