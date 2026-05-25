import { Wallet, TrendingUp, Shield, CheckCircle, DollarSign, Package, ChevronRight } from 'lucide-react';
import { DemoHeader } from '../producer/DemoHeader';
import { motion } from 'motion/react';
import { getProducerAvailableStock } from '@/features/harvests/harvest.selectors';
import { getProducerOrders } from '@/features/orders/order.selectors';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface WalletOverviewProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function WalletOverview({ onNavigate, onChangeProfile }: WalletOverviewProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const creditScore = currentState.creditScores.find((score) => score.producerId === producer?.id);
  const completedOrders = producer
    ? getProducerOrders(currentState, producer.id).filter((order) => order.status === 'completed')
    : [];
  const totalRevenue = completedOrders.reduce((total, order) => total + order.totalAmountFc, 0);
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;
  const score = creditScore?.score ?? 0;
  const maxScore = creditScore?.maxScore ?? 100;
  const percentage = (score / maxScore) * 100;
  const successRate = completedOrders.length > 0 ? 100 : 0;
  const levelLabel =
    creditScore?.level === 'green'
      ? 'Niveau A'
      : creditScore?.level === 'orange'
      ? 'Niveau B'
      : 'Niveau C';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Portefeuille AgriBox</h1>
          <p className="text-gray-600">Votre profil financier agricole</p>
        </motion.div>

        {/* Credit Score Hero */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />

          <div className="relative">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-emerald-100 mb-1">Score de Crédit</p>
                <p className="text-xs text-emerald-200">{producer?.name ?? 'Producteur'}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                <Shield className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">{levelLabel}</span>
              </div>
            </div>

            {/* Score */}
            <div className="mb-6">
              <div className="flex items-end gap-3 mb-3">
                <span className="text-6xl font-bold text-white">{score}</span>
                <span className="text-2xl text-white/80 mb-2">/ {maxScore}</span>
              </div>

              {/* Progress bar */}
              <div className="h-3 bg-white/20 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: '55%' }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-white rounded-full shadow-lg"
                />
              </div>

              {/* Status */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30">
                <CheckCircle className="w-5 h-5 text-white" />
                <span className="font-semibold text-white">
                  {creditScore?.eligibleForCredit ? 'Éligible au microcrédit' : 'Éligibilité en progression'}
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-xs text-emerald-100 mb-1">Transactions</p>
                <p className="text-2xl font-semibold text-white">{completedOrders.length}</p>
                <p className="text-xs text-emerald-200">Complétée{completedOrders.length > 1 ? 's' : ''}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-xs text-emerald-100 mb-1">Taux réussite</p>
                <p className="text-2xl font-semibold text-white">{successRate}%</p>
                <p className="text-xs text-emerald-200">
                  {successRate === 100 ? 'Excellent' : 'En progression'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Financial Summary */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Activité financière</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Revenus générés</p>
                  <p className="text-sm font-medium text-gray-900">Dernière transaction</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-emerald-600">{totalRevenue.toLocaleString('fr-FR')}</p>
                <p className="text-xs text-gray-600">FC</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-100">
                  <Package className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Stock restant</p>
                  <p className="text-sm font-medium text-gray-900">Maïs disponible</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{availableStock}</p>
                <p className="text-xs text-gray-600">sacs</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-blue-100">
              <Shield className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Profil fiable</h3>
              <p className="text-sm text-gray-700">Vérifié par AgriBox</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Champ vérifié à Kalemie</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Récolte enregistrée</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Transaction Escrow réussie</span>
            </div>
          </div>
        </motion.div>

        {/* Score Detail Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button
            onClick={() => onNavigate?.('credit-score-detail')}
            className="w-full p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg hover:shadow-xl transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-100">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">Détail du score crédit</p>
                  <p className="text-sm text-gray-600">Voir la décomposition</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-3"
        >
          <button
            onClick={() => onNavigate?.('credit-request')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <Wallet className="w-6 h-6" />
            Demander un crédit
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
