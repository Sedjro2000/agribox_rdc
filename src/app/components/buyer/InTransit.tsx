import { Truck, User, Package, MapPin, CheckCircle } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { EscrowTimeline } from './EscrowTimeline';
import { motion } from 'motion/react';
import { useState } from 'react';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';
import { getBuyerOrders } from '@/features/orders/order.selectors';

interface InTransitProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  selectedOrderId?: string | null;
}

export function InTransit({ onNavigate, onChangeProfile, selectedOrderId }: InTransitProps) {
  const [errorMessage, setErrorMessage] = useState('');
  const currentState = useDemoResourceState();
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOrders = buyer ? getBuyerOrders(currentState, buyer.id) : [];
  const order =
    buyerOrders.find((item) => item.id === selectedOrderId && item.status === 'in_transit') ??
    buyerOrders.find((item) => item.status === 'in_transit');
  const vendor = currentState.users.find((user) => user.id === order?.producerId);

  const handleConfirmReception = async () => {
    if (!order) {
      return;
    }

    const result = await demoApi.confirmDelivery(order.id);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    onNavigate?.('funds-released');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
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
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="relative p-6 rounded-full bg-blue-500 shadow-2xl shadow-blue-500/50">
              <Truck className="w-16 h-16 text-white" strokeWidth={2.5} />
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
          <h1 className="text-3xl font-semibold text-gray-900">En transit</h1>
          <p className="text-lg text-gray-600">Votre commande est en route</p>
        </motion.div>

        {/* Status Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-blue-100">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-1">Le vendeur a confirmé l'expédition</p>
              <p className="text-sm text-gray-700">
                Vos fonds restent sécurisés jusqu'à confirmation de réception
              </p>
            </div>
          </div>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Détails de la commande</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <User className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Vendeur</p>
                  <p className="font-semibold text-gray-900">{vendor?.name ?? 'Producteur'}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-1 text-xs text-gray-600">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{vendor?.location.split(',')[0] ?? 'RDC'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-100">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Acheteuse</p>
                  <p className="font-semibold text-gray-900">{buyer?.name ?? 'Acheteuse'}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-1 text-xs text-gray-600">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{buyer?.location.split(',')[0] ?? 'RDC'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-100">
                  <Package className="w-5 h-5 text-amber-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Produit</span>
              </div>
              <span className="font-semibold text-gray-900">{order?.quantityBags ?? 0} sacs de maïs</span>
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
          <EscrowTimeline currentStep={2} />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="space-y-3"
        >
          {errorMessage ? (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : null}
          {order ? (
            <>
              <button
                onClick={handleConfirmReception}
                className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
              >
                <CheckCircle className="w-6 h-6" />
                Confirmer la réception
              </button>

              <p className="text-xs text-center text-gray-600">
                Confirmez uniquement après avoir reçu votre commande
              </p>
            </>
          ) : (
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-sm text-blue-700">
              L'expedition n'a pas encore ete confirmee par le vendeur.
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
