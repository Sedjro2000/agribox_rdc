import { Shield, DollarSign, User, Package } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { EscrowTimeline } from './EscrowTimeline';
import { motion } from 'motion/react';
import { useDemoResourceState } from '@/lib/api/demo-state';
import { getBuyerOrders } from '@/features/orders/order.selectors';

interface FundsLockedProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  selectedOrderId?: string | null;
}

export function FundsLocked({ onNavigate, onChangeProfile, selectedOrderId }: FundsLockedProps) {
  const currentState = useDemoResourceState();
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOrders = buyer ? getBuyerOrders(currentState, buyer.id) : [];
  const order =
    buyerOrders.find((item) => item.id === selectedOrderId && item.status === 'funds_locked') ??
    buyerOrders.find((item) => item.status === 'funds_locked');
  const escrow = currentState.escrowTransactions.find((item) => item.orderId === order?.id);
  const vendor = currentState.users.find((user) => user.id === order?.producerId);
  const amount = escrow?.amountFc ?? order?.totalAmountFc ?? 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <BuyerHeader
        onChangeProfile={onChangeProfile}
        onNavigateMyOrders={() => onNavigate?.('buyer-orders')}
      />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Status Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="flex justify-center pt-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-3xl" />
            <div className="relative p-6 rounded-full bg-orange-500 shadow-2xl shadow-orange-500/50">
              <Shield className="w-16 h-16 text-white" strokeWidth={2.5} />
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
          <h1 className="text-3xl font-semibold text-gray-900">Fonds bloqués</h1>
          <p className="text-lg text-gray-600">Paiement sécurisé en attente</p>
        </motion.div>

        {/* Amount Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-600 shadow-xl shadow-orange-500/25"
        >
          <div className="text-center">
            <p className="text-sm text-orange-100 mb-2">Montant bloqué</p>
            <p className="text-5xl font-bold text-white mb-1">{amount.toLocaleString()}</p>
            <p className="text-xl text-orange-100">Francs congolais</p>
          </div>
        </motion.div>

        {/* Escrow Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-orange-200 shadow-lg"
        >
          <div className="flex items-start gap-4 mb-5">
            <div className="p-3 rounded-2xl bg-orange-100">
              <Shield className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Protection Escrow activée</h3>
              <p className="text-sm text-gray-700">
                L'argent est sécurisé par AgriBox jusqu'à confirmation de livraison
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Vendeur</span>
              </div>
              <span className="font-semibold text-gray-900">{vendor?.name ?? 'Producteur'}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Produit</span>
              </div>
              <span className="font-semibold text-gray-900">{order?.quantityBags ?? 0} sacs de maïs</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Montant</span>
              </div>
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
          <h3 className="font-semibold text-gray-900 mb-5">Suivi de la transaction</h3>
          <EscrowTimeline currentStep={1} />
        </motion.div>

        {/* Next Step */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
        >
          <p className="text-sm text-blue-900 font-medium mb-1">Prochaine étape</p>
          <p className="text-sm text-blue-700">
            Le vendeur doit confirmer l'expedition avant que la commande passe en transit.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
