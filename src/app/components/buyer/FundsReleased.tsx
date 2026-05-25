import { CheckCircle, TrendingUp, User, Star } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { EscrowTimeline } from './EscrowTimeline';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';
import { getBuyerOrders } from '@/features/orders/order.selectors';

interface FundsReleasedProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  selectedOrderId?: string | null;
}

export function FundsReleased({ onNavigate, onChangeProfile, selectedOrderId }: FundsReleasedProps) {
  const currentState = useDemoResourceState();
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOrders = buyer ? getBuyerOrders(currentState, buyer.id) : [];
  const order =
    buyerOrders.find(
      (item) =>
        item.id === selectedOrderId &&
        (item.status === 'delivered' || item.status === 'completed'),
    ) ??
    buyerOrders.find((item) => item.status === 'delivered' || item.status === 'completed');
  const vendor = currentState.users.find((user) => user.id === order?.producerId);
  const escrow = currentState.escrowTransactions.find((item) => item.orderId === order?.id);
  const amount = escrow?.amountFc ?? order?.totalAmountFc ?? 0;
  const creditScore = currentState.creditScores.find((score) => score.producerId === order?.producerId);
  const scoreWidth = `${Math.min(100, creditScore?.score ?? 0)}%`;

  useEffect(() => {
    if (!order || order.status !== 'delivered') {
      return;
    }

    void demoApi.releaseFunds(order.id);
  }, [currentState, order]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <BuyerHeader
        onChangeProfile={onChangeProfile}
        onNavigateMyOrders={() => onNavigate?.('buyer-orders')}
      />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="flex justify-center pt-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-3xl" />
            <div className="relative p-6 rounded-full bg-emerald-500 shadow-2xl shadow-emerald-500/50">
              <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center space-y-3"
        >
          <h1 className="text-3xl font-semibold text-gray-900">Fonds libérés !</h1>
          <p className="text-lg text-gray-600">Transaction complétée avec succès</p>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
        >
          <div className="text-center mb-5">
            <p className="text-sm text-emerald-100 mb-2">Montant libéré vers le vendeur</p>
            <p className="text-5xl font-bold text-white mb-1">{amount.toLocaleString()}</p>
            <p className="text-xl text-emerald-100">Francs congolais</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-white mb-1">
                  La réception est confirmée
                </p>
                <p className="text-xs text-white/90">
                  Les fonds sont maintenant disponibles pour {vendor?.name ?? 'le vendeur'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transaction Details */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Récapitulatif de la transaction</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Statut</span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">Réussie</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Vendeur</span>
              <span className="font-semibold text-gray-900">{vendor?.name ?? 'Producteur'}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Produit</span>
              <span className="font-semibold text-gray-900">{order?.quantityBags ?? 0} sacs de maïs</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-gray-600">Montant total</span>
              <span className="font-semibold text-gray-900">{amount.toLocaleString()} FC</span>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-5">Historique de la transaction</h3>
          <EscrowTimeline currentStep={3} />
        </motion.div>

        {/* Credit Impact */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Score de crédit amélioré</p>
              <p className="text-sm text-blue-200">
                Cette transaction renforce l'historique de fiabilite du vendeur.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
            <p className="text-xs text-blue-200 mb-2">Impact sur le score du vendeur</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: scoreWidth }}
                  transition={{ delay: 0.8, duration: 1 }}
                  className="h-full bg-emerald-400 rounded-full"
                />
              </div>
              <span className="text-sm font-semibold text-white">{creditScore?.score ?? 0} / 100</span>
            </div>
          </div>
        </motion.div>

        {/* Rating (optional) */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="p-5 rounded-2xl bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <User className="w-5 h-5 text-amber-600" />
            <p className="text-sm font-medium text-gray-900">Évaluer {vendor?.name ?? 'le vendeur'}</p>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} className="hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-amber-400 fill-amber-400" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="space-y-3"
        >
          <button
            onClick={() => onNavigate?.('marketplace')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all text-lg"
          >
            Retour au marché
          </button>

          <button
            onClick={() => onNavigate?.('marketplace')}
            className="w-full px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-md text-gray-900 font-medium border border-black/10 hover:bg-white/80 transition-all"
          >
            Terminer
          </button>
        </motion.div>

      </div>
    </div>
  );
}
