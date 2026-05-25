import { CheckCircle, Package, MapPin, Shield, ShoppingBag } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { getOfferAvailableQuantity } from '@/features/offers/offer.selectors';
import { getOrderTotalAmount } from '@/features/orders/order.selectors';
import {
  getCurrencyLabel,
  getProductLabel,
  getUnitPriceLabel,
} from '@/lib/utils/agribox-display';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface OfferPublishedProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function OfferPublished({ onNavigate, onChangeProfile }: OfferPublishedProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const latestOffer = currentState.offers
    .filter((offer) => offer.producerId === producer?.id)
    .slice()
    .sort((left, right) => (right.publishedAt ?? '').localeCompare(left.publishedAt ?? ''))[0];
  const offerQuantity = latestOffer ? getOfferAvailableQuantity(currentState, latestOffer.id) : 0;
  const offerValue = latestOffer ? getOrderTotalAmount(offerQuantity, latestOffer.unitPriceFc) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-140px)]">
        <div className="w-full space-y-8">

          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-3xl" />
              <div className="relative p-6 rounded-full bg-emerald-500 shadow-2xl shadow-emerald-500/50">
                <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
              </div>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center space-y-3"
          >
            <h1 className="text-3xl font-semibold text-gray-900">Offre publiée !</h1>
            <p className="text-lg text-gray-600">Votre stock est maintenant visible sur le marché</p>
          </motion.div>

          {/* Offer Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-100">
                  <Package className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {latestOffer ? getProductLabel(latestOffer.productType) : 'Produit'}
                  </h3>
                  <p className="text-sm text-gray-600">Produit agricole</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-300">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-medium text-emerald-700">Stock vérifié</span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4 mb-5">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
                <span className="text-sm font-medium text-gray-700">Quantité</span>
                <span className="text-2xl font-bold text-gray-900">{offerQuantity} sacs</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
                <span className="text-sm font-medium text-gray-700">Prix unitaire</span>
                <div className="text-right">
                  <p className="text-2xl font-bold text-emerald-600">
                    {latestOffer ? latestOffer.unitPriceFc.toLocaleString('fr-FR') : 0}
                  </p>
                  <p className="text-xs text-gray-600">{getUnitPriceLabel()}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50">
                <MapPin className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{latestOffer?.location ?? producer?.location ?? 'Localisation inconnue'}</p>
                  <p className="text-xs text-gray-600">Localisation du stock</p>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="pt-5 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Valeur totale</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-900">{offerValue.toLocaleString('fr-FR')}</p>
                  <p className="text-sm text-gray-600">{getCurrencyLabel()}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-900 mb-1">Paiement sécurisé Escrow</p>
                <p className="text-xs text-blue-700">
                  Les fonds seront bloqués lors de la commande et libérés après confirmation de livraison
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="space-y-3"
          >
            <button
              onClick={() => onNavigate?.('marketplace')}
              className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
            >
              <ShoppingBag className="w-6 h-6" />
              Voir dans le marché
            </button>

            <button
              onClick={() => onNavigate?.('dashboard')}
              className="w-full px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-md text-gray-900 font-medium border border-black/10 hover:bg-white/80 transition-all"
            >
              Retour au dashboard
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
