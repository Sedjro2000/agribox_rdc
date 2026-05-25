import { Sprout, MapPin, User, Shield, ChevronRight } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { motion } from 'motion/react';
import { useState } from 'react';
import { getOfferAvailableQuantity, getPublishedOffers } from '@/features/offers/offer.selectors';
import { getProductLabel, getUnitPriceLabel } from '@/lib/utils/agribox-display';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface MarketplaceProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function Marketplace({ onNavigate, onChangeProfile }: MarketplaceProps) {
  const [search, setSearch] = useState('');
  const currentState = useDemoResourceState();
  const publishedOffers = getPublishedOffers(currentState);
  const filteredOffers = publishedOffers.filter((offer) =>
    offer.productType.toLowerCase().includes(search.toLowerCase()),
  );
  const featuredOffer = filteredOffers
    .slice()
    .sort((left, right) => (right.publishedAt ?? '').localeCompare(left.publishedAt ?? ''))[0];
  const vendor = currentState.users.find((user) => user.id === featuredOffer?.producerId);
  const availableQuantity = featuredOffer
    ? getOfferAvailableQuantity(currentState, featuredOffer.id)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <BuyerHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Marché AgriBox</h1>
          <p className="text-gray-600">Produits agricoles vérifiés</p>
        </motion.div>

        {/* Search/Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:outline-none text-gray-900 placeholder:text-gray-500"
          />
        </motion.div>

        {featuredOffer ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => onNavigate?.('offer-detail')}
            className="group cursor-pointer"
          >
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl hover:shadow-2xl transition-all">

              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg">
                    <Sprout className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900">
                      {getProductLabel(featuredOffer.productType)}
                    </h3>
                    <p className="text-sm text-gray-600">Produit agricole</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-300">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-700">Stock vérifié</span>
                </div>
              </div>

              {/* Vendor */}
              <div className="flex items-center gap-3 mb-5 p-4 rounded-2xl bg-gray-50">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <User className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Vendeur</p>
                  <p className="font-semibold text-gray-900">{vendor?.name ?? 'Producteur'}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{featuredOffer.location.split(',')[0]}</span>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
                  <p className="text-xs text-gray-600 mb-1">Quantité disponible</p>
                  <p className="text-2xl font-bold text-gray-900">{availableQuantity}</p>
                  <p className="text-sm text-gray-700">sacs</p>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1">Prix unitaire</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {featuredOffer.unitPriceFc.toLocaleString('fr-FR')}
                  </p>
                  <p className="text-sm text-gray-700">{getUnitPriceLabel()}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 mb-5 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{featuredOffer.location}</span>
              </div>

              {/* CTA */}
              <button className="w-full px-6 py-3.5 rounded-2xl bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                <span>Voir l'offre</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl text-sm text-gray-600">
            Aucune offre publiée ne correspond à votre recherche pour le moment.
          </div>
        )}

        {/* Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
        >
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">Paiement sécurisé Escrow</p>
              <p className="text-xs text-blue-700">
                Vos fonds sont protégés jusqu'à confirmation de livraison
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
