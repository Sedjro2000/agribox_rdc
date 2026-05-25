import { Package, CheckCircle, TrendingUp, ArrowLeft, Sprout } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { getProducerAvailableStock, getProducerTotalDeclaredStock } from '@/features/harvests/harvest.selectors';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface MyStockProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function MyStock({ onNavigate, onChangeProfile }: MyStockProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const totalStock = producer ? getProducerTotalDeclaredStock(currentState, producer.id) : 0;
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;
  const soldStock = Math.max(0, totalStock - availableStock);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('dashboard')}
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
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mon Stock</h1>
          <p className="text-gray-600">Gérez vos produits disponibles</p>
        </motion.div>

        {/* Stock Hero */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-xl shadow-amber-500/25"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sprout className="w-8 h-8 text-white" />
            <h2 className="text-3xl font-semibold text-white">Maïs</h2>
          </div>

          <div className="text-center mb-6">
            <p className="text-lg text-amber-100 mb-2">Stock total</p>
            <p className="text-6xl font-bold text-white mb-2">{totalStock}</p>
            <p className="text-2xl text-white/90">sacs</p>
          </div>

          <div className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30">
            <CheckCircle className="w-5 h-5 text-white" />
            <span className="text-sm font-medium text-white">Prêt à vendre</span>
          </div>
        </motion.div>

        {/* Stock Details */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Détails du stock</h3>

          <div className="space-y-4">
            {/* Available */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <Package className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Disponible à la vente</span>
              </div>
              <span className="text-2xl font-semibold text-emerald-600">{availableStock}</span>
            </div>

            {/* Sold */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gray-100">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Vendu</span>
              </div>
              <span className="text-2xl font-semibold text-gray-900">{soldStock}</span>
            </div>
          </div>
        </motion.div>

        {/* Stock Status */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Statut</h3>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50">
              <div className="p-2 rounded-full bg-emerald-500">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Prêt à vendre</p>
                <p className="text-sm text-gray-600">Stock vérifié et disponible</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
        >
          <p className="text-sm text-blue-900">
            💡 Créez une offre de vente pour proposer votre stock sur le marché AgriBox
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-3"
        >
          <button
            onClick={() => onNavigate?.('create-offer')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <TrendingUp className="w-6 h-6" />
            Vendre ce stock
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
  );
}
