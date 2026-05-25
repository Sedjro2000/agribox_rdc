import { Sprout, Package, ShoppingBag, Wallet, TrendingUp, ChevronRight } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { getProducerAvailableStock } from '@/features/harvests/harvest.selectors';
import type { Producer } from '@/types/agribox.types';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface ProducerDashboardMainProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function ProducerDashboardMain({ onNavigate, onChangeProfile }: ProducerDashboardMainProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;
  const creditScore = currentState.creditScores.find((score) => score.producerId === producer?.id);
  const scoreValue = creditScore?.score ?? 0;
  const scoreProgress = creditScore ? `${Math.min(100, creditScore.score)}%` : '0%';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Welcome */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Bonjour {producer?.name.split(' ')[0] ?? 'Producteur'} 👋
          </h1>
          <p className="text-gray-600">Gérez votre activité agricole</p>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-emerald-100 mb-1">Stock disponible</p>
              <p className="text-4xl font-semibold text-white mb-1">{availableStock}</p>
              <p className="text-lg text-white/90">sacs de maïs</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-sm">
              <Package className="w-7 h-7 text-white" />
            </div>
          </div>
          <div className="pt-4 border-t border-white/20">
            <p className="text-sm text-white/80">Prêt à vendre sur le marché</p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => onNavigate?.('field')}
            className="group"
          >
            <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg hover:shadow-xl transition-all text-left">
              <div className="p-3 rounded-xl bg-green-100 mb-3 inline-flex">
                <Sprout className="w-6 h-6 text-green-600" />
              </div>
              <p className="font-semibold text-gray-900 mb-1">Mon Champ</p>
              <p className="text-xs text-gray-600 mb-2">{producer?.fieldName ?? 'Champ principal'}</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <span>Voir détails</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.button>

          <motion.button
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => onNavigate?.('stock')}
            className="group"
          >
            <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg hover:shadow-xl transition-all text-left">
              <div className="p-3 rounded-xl bg-amber-100 mb-3 inline-flex">
                <Package className="w-6 h-6 text-amber-600" />
              </div>
              <p className="font-semibold text-gray-900 mb-1">Mon Stock</p>
              <p className="text-xs text-gray-600 mb-2">{availableStock} sacs</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <span>Gérer</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.button>

          <motion.button
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={() => onNavigate?.('marketplace')}
            className="group"
          >
            <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg hover:shadow-xl transition-all text-left">
              <div className="p-3 rounded-xl bg-blue-100 mb-3 inline-flex">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
              <p className="font-semibold text-gray-900 mb-1">Le Marché</p>
              <p className="text-xs text-gray-600 mb-2">Acheter & Vendre</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <span>Explorer</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.button>

          <motion.button
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={() => onNavigate?.('wallet')}
            className="group"
          >
            <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg hover:shadow-xl transition-all text-left">
              <div className="p-3 rounded-xl bg-purple-100 mb-3 inline-flex">
                <Wallet className="w-6 h-6 text-purple-600" />
              </div>
              <p className="font-semibold text-gray-900 mb-1">Portefeuille</p>
              <p className="text-xs text-gray-600 mb-2">AgriBox Wallet</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <span>Consulter</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.button>
        </div>

        {/* Credit Score */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-5 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-blue-200 mb-1">Score de Crédit AgriBox</p>
              <div className="flex items-end gap-2">
                <p className="text-4xl font-semibold text-white">{scoreValue}</p>
                <p className="text-xl text-blue-200 mb-1">/100</p>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
              style={{ width: scoreProgress }}
            />
          </div>
          <p className="text-xs text-blue-200">Complétez des transactions pour améliorer votre score</p>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            onClick={() => onNavigate?.('declare-harvest')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <Sprout className="w-6 h-6" />
            Déclarer une récolte
          </button>
        </motion.div>

      </div>
    </div>
  );
}
