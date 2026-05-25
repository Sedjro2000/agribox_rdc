import { Package, TrendingUp, DollarSign, ArrowLeft, Sparkles, CheckCircle } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getProducerAvailableStock } from '@/features/harvests/harvest.selectors';
import { getSellerOffers } from '@/features/offers/offer.selectors';
import { createOfferSchema, type OfferFormValues } from '@/lib/validators/offer.schema';
import {
  formatCurrencyFc,
  getCurrencyLabel,
  getProductLabel,
  getUnitPriceLabel,
  MARKET_REFERENCE_PRICES_FC,
} from '@/lib/utils/agribox-display';
import type { Producer } from '@/types/agribox.types';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface CreateOfferProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function CreateOffer({ onNavigate, onChangeProfile }: CreateOfferProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;
  const latestHarvest = currentState.harvests
    .filter((harvest) => harvest.producerId === producer?.id && harvest.status !== 'archived')
    .slice()
    .sort((left, right) => right.harvestedAt.localeCompare(left.harvestedAt))[0];
  const sellerOffers = producer ? getSellerOffers(currentState, producer.id) : [];
  const latestProducerOffer = sellerOffers[0];
  const activeOffer = sellerOffers.find(
    (offer) =>
      offer.productType === producer?.mainProduct &&
      (offer.status === 'draft' || offer.status === 'published' || offer.status === 'sold_out'),
  );
  const isEditingActiveOffer = Boolean(activeOffer);

  const [errorMessage, setErrorMessage] = useState('');
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OfferFormValues>({
    resolver: zodResolver(createOfferSchema(availableStock)),
    defaultValues: {
      unitPriceFc: undefined,
      quantityBags: availableStock || 1,
    },
  });

  useEffect(() => {
    reset({
      unitPriceFc: activeOffer?.unitPriceFc ?? latestProducerOffer?.unitPriceFc,
      quantityBags:
        activeOffer?.status === 'sold_out'
          ? Math.max(availableStock, 1)
          : activeOffer?.quantityBags ?? (availableStock || 1),
    });
  }, [
    activeOffer?.quantityBags,
    activeOffer?.status,
    activeOffer?.unitPriceFc,
    availableStock,
    latestProducerOffer?.unitPriceFc,
    reset,
  ]);

  const marketPrices = [
    { label: 'Prix marché local', value: formatCurrencyFc(MARKET_REFERENCE_PRICES_FC.local), color: 'blue' },
    { label: 'Prix marché provincial', value: formatCurrencyFc(MARKET_REFERENCE_PRICES_FC.provincial), color: 'purple' },
    {
      label: 'Dernier prix publié',
      value: latestProducerOffer ? latestProducerOffer.unitPriceFc.toLocaleString('fr-FR') : 'À définir',
      color: 'emerald',
      recommended: true,
    },
  ];

  const price = watch('unitPriceFc');
  const quantityBags = watch('quantityBags') || 0;
  const parsedPrice = Number(price);
  const estimatedRevenue =
    Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice * quantityBags : 0;

  const handleCreateOffer = async ({ unitPriceFc, quantityBags }: OfferFormValues) => {
    if (!producer) {
      setErrorMessage('Aucun producteur actif trouvé pour publier une offre.');
      return;
    }

    if (!latestHarvest) {
      setErrorMessage("Aucune récolte disponible pour créer une offre.");
      return;
    }

    const result = await demoApi.createOffer({
      producerId: producer.id,
      harvestId: latestHarvest.id,
      productType: producer.mainProduct,
      unitPriceFc,
      quantityBags,
      location: producer.location,
      status: 'published',
    });

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    onNavigate?.('offer-published');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('stock')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            {isEditingActiveOffer ? 'Mettre à jour mon offre' : 'Créer une offre'}
          </h1>
          <p className="text-gray-600">
            {isEditingActiveOffer
              ? 'Une seule offre active par produit: cette publication mettra à jour votre offre actuelle.'
              : 'Fixez votre prix de vente'}
          </p>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-100">
                <Package className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {producer ? getProductLabel(producer.mainProduct) : 'Produit'}
                </h3>
                <p className="text-sm text-gray-600">Quantité disponible</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900">{availableStock}</p>
              <p className="text-sm text-gray-600">sacs</p>
            </div>
          </div>
        </motion.div>

        {activeOffer ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200"
          >
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-emerald-900">Offre active detectee</p>
                <p className="text-sm text-emerald-700">
                  {activeOffer.quantityBags} sacs a {formatCurrencyFc(activeOffer.unitPriceFc)} FC / sac.
                  La validation ci-dessous mettra cette offre a jour.
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}

        {/* Market Prices */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Prix de référence</h3>

          {marketPrices.map((item, index) => (
            <div
              key={index}
              className={`p-5 rounded-2xl border-2 ${
                item.recommended
                  ? 'bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-300'
                  : 'bg-white/60 backdrop-blur-md border-black/5'
              } shadow-lg relative`}
            >
              {item.recommended && (
                <div className="absolute -top-3 left-4">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-medium shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    Recommandé
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-${item.color}-100`}>
                <TrendingUp className={`w-5 h-5 text-${item.color}-600`} />
              </div>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
                <div className="text-right">
                  <p className="text-xl font-semibold text-gray-900">{item.value}</p>
                  <p className="text-xs text-gray-600">{getUnitPriceLabel()}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Price Input */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <label className="block text-sm font-medium text-gray-700 mb-3">Votre prix de vente</label>
          <div className="relative">
            <input
              type="number"
              {...register('unitPriceFc', { valueAsNumber: true })}
              className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-emerald-300 focus:border-emerald-500 focus:outline-none text-4xl font-bold text-gray-900 transition-all"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <span className="text-xl font-medium text-gray-500">{getUnitPriceLabel()}</span>
            </div>
          </div>
          {errors.unitPriceFc ? (
            <p className="mt-3 text-sm text-red-700">{errors.unitPriceFc.message}</p>
          ) : null}

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700 mb-3">Quantité mise en offre</label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max={Math.max(availableStock, 1)}
                {...register('quantityBags', { valueAsNumber: true })}
                className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-3xl font-semibold text-gray-900 transition-all"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2">
                <span className="text-xl font-medium text-gray-500">sacs</span>
              </div>
            </div>
            {errors.quantityBags ? (
              <p className="mt-3 text-sm text-red-700">{errors.quantityBags.message}</p>
            ) : null}
            <p className="mt-3 text-sm text-gray-600">
              Stock disponible maximum : {availableStock} sacs
            </p>
          </div>

          {/* Calculation */}
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Revenu total estimé</span>
              <div className="text-right">
                <p className="text-2xl font-bold text-emerald-600">
                  {estimatedRevenue.toLocaleString('fr-FR')}
                </p>
                <p className="text-xs text-gray-600">{getCurrencyLabel()}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {errorMessage ? (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        {/* Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
        >
          <div className="flex items-start gap-3">
            <DollarSign className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-900">
              Votre offre sera visible par tous les acheteurs AgriBox. Les paiements sont sécurisés via Escrow.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            onClick={handleSubmit(handleCreateOffer)}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <CheckCircle className="w-6 h-6" />
            {isEditingActiveOffer ? "Mettre a jour l'offre" : "Publier l'offre"}
          </button>
        </motion.div>

      </div>
    </div>
  );
}
