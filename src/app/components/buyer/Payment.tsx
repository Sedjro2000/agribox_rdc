import { CreditCard, Shield, ArrowLeft, Lock } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { motion } from 'motion/react';
import { useState } from 'react';
import { getCurrencyLabel } from '@/lib/utils/agribox-display';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';
import { getBuyerOrders } from '@/features/orders/order.selectors';

interface PaymentProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  selectedOrderId?: string | null;
}

export function Payment({ onNavigate, onChangeProfile, selectedOrderId }: PaymentProps) {
  const currentState = useDemoResourceState();
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOrders = buyer ? getBuyerOrders(currentState, buyer.id) : [];
  const order =
    buyerOrders.find(
      (item) =>
        item.id === selectedOrderId &&
        (item.status === 'pending_payment' || item.status === 'draft'),
    ) ??
    buyerOrders.find((item) => item.status === 'pending_payment' || item.status === 'draft');
  const amount = order?.totalAmountFc ?? 0;

  const handlePayment = async () => {
    if (!order) {
      return;
    }

    setIsSubmitting(true);
    const result = await demoApi.simulatePayment(order.id);
    setIsSubmitting(false);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    onNavigate?.('funds-locked');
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
          onClick={() => onNavigate?.('offer-detail')}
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
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Paiement</h1>
          <p className="text-gray-600">Finaliser votre commande</p>
        </motion.div>

        {/* Amount */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-xl shadow-blue-500/25"
        >
          <p className="text-sm text-blue-100 mb-2 text-center">Montant à payer</p>
          <p className="text-5xl font-bold text-white text-center mb-1">{amount.toLocaleString()}</p>
          <p className="text-xl text-blue-100 text-center">{getCurrencyLabel()}</p>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Méthode de paiement</h3>

          <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-100">
                <CreditCard className="w-7 h-7 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">Mobile Money</p>
                <p className="text-sm text-gray-600">Paiement sécurisé instantané</p>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-purple-500 bg-purple-500 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-xl bg-orange-100">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Paiement sécurisé par AgriBox</h3>
              <p className="text-sm text-gray-700">Comment fonctionne l'Escrow ?</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                1
              </div>
              <p className="text-sm text-gray-700">Vos fonds sont bloqués en sécurité</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                2
              </div>
              <p className="text-sm text-gray-700">Le vendeur expédie votre commande</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                3
              </div>
              <p className="text-sm text-gray-700">Après confirmation, les fonds sont libérés</p>
            </div>
          </div>
        </motion.div>

        {/* Security Badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200"
        >
          <div className="flex items-center justify-center gap-2 text-emerald-700">
            <Lock className="w-5 h-5" />
            <p className="text-sm font-medium">Transaction cryptée et sécurisée</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {errorMessage ? (
            <div className="mb-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : null}
          <button
            onClick={handlePayment}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-2xl bg-blue-500 text-white font-semibold shadow-xl shadow-blue-500/25 hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <Shield className="w-6 h-6" />
            Confirmer le paiement
          </button>
        </motion.div>

      </div>
    </div>
  );
}
