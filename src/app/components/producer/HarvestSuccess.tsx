import { CheckCircle, Package, TrendingUp } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { getProducerAvailableStock } from '@/features/harvests/harvest.selectors';
import { getProductLabel } from '@/lib/utils/agribox-display';
import type { Producer } from '@/types/agribox.types';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface HarvestSuccessProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function HarvestSuccess({ onNavigate, onChangeProfile }: HarvestSuccessProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer =>
      user.id === currentState.activeUserId && user.role === 'producer',
  );
  const latestHarvest = currentState.harvests
    .filter((harvest) => harvest.producerId === producer?.id)
    .slice()
    .sort((left, right) => right.harvestedAt.localeCompare(left.harvestedAt))[0];
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;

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
            <h1 className="text-3xl font-semibold text-gray-900">Stock mis à jour !</h1>
            <p className="text-lg text-gray-600">Votre récolte a été ajoutée avec succès</p>
          </motion.div>

          {/* Stock Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Package className="w-8 h-8 text-white" />
              <h2 className="text-2xl font-semibold text-white">
                {producer ? getProductLabel(producer.mainProduct) : 'Produit'}
              </h2>
            </div>

            <div className="text-center mb-6">
              <p className="text-lg text-emerald-100 mb-2">Stock disponible</p>
              <p className="text-6xl font-bold text-white mb-2">{availableStock}</p>
              <p className="text-2xl text-white/90">sacs</p>
            </div>

            <div className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
              <TrendingUp className="w-5 h-5 text-white" />
              <p className="text-sm text-white font-medium">Disponible à la vente</p>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
          >
            <p className="text-sm text-blue-900 text-center">
              {latestHarvest
                ? `${latestHarvest.quantityBags} sacs ont été enregistrés. Vous pouvez maintenant mettre ce stock en vente sur le marché AgriBox.`
                : 'Vous pouvez maintenant mettre ce stock en vente sur le marché AgriBox'}
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="space-y-3"
          >
            <button
              onClick={() => onNavigate?.('stock')}
              className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all text-lg"
            >
              Voir mon stock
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
