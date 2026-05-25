import { ArrowLeft, Package, Truck, Wallet } from 'lucide-react';
import { BuyerHeader } from './BuyerHeader';
import { motion } from 'motion/react';
import { getBuyerOrders } from '@/features/orders/order.selectors';
import { formatCurrencyFc, getProductLabel } from '@/lib/utils/agribox-display';
import { useDemoResourceState } from '@/lib/api/demo-state';
import type { Order, OrderStatus } from '@/types/agribox.types';

interface MyOrdersProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
  onSelectOrder?: (orderId: string) => void;
}

function getBuyerOrderScreen(status: OrderStatus) {
  switch (status) {
    case 'draft':
    case 'pending_payment':
      return 'payment';
    case 'funds_locked':
      return 'funds-locked';
    case 'in_transit':
      return 'in-transit';
    case 'delivered':
    case 'completed':
      return 'funds-released';
    default:
      return 'marketplace';
  }
}

function getBuyerOrderStatusLabel(status: OrderStatus) {
  switch (status) {
    case 'draft':
    case 'pending_payment':
      return 'Paiement en attente';
    case 'funds_locked':
      return 'Fonds bloques';
    case 'in_transit':
      return 'En transit';
    case 'delivered':
      return 'Livree';
    case 'completed':
      return 'Terminee';
    case 'cancelled':
      return 'Annulee';
    default:
      return 'Commande';
  }
}

function getBuyerOrderStatusClasses(status: OrderStatus) {
  switch (status) {
    case 'draft':
    case 'pending_payment':
      return 'bg-amber-100 text-amber-700';
    case 'funds_locked':
      return 'bg-orange-100 text-orange-700';
    case 'in_transit':
      return 'bg-blue-100 text-blue-700';
    case 'delivered':
    case 'completed':
      return 'bg-emerald-100 text-emerald-700';
    case 'cancelled':
      return 'bg-gray-200 text-gray-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function getOrderVendorName(order: Order, state: ReturnType<typeof useDemoResourceState>) {
  return state.users.find((user) => user.id === order.producerId)?.name ?? 'Vendeur';
}

export function MyOrders({ onNavigate, onChangeProfile, onSelectOrder }: MyOrdersProps) {
  const currentState = useDemoResourceState();
  const buyer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'buyer',
  );
  const buyerOrders = buyer ? getBuyerOrders(currentState, buyer.id) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <BuyerHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <button
          onClick={() => onNavigate?.('marketplace')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour au marché</span>
        </button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mes commandes</h1>
          <p className="text-gray-600">Suivez vos achats et leur progression</p>
        </motion.div>

        {buyerOrders.length > 0 ? (
          <div className="space-y-4">
            {buyerOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.05 * (index + 1) }}
                className="rounded-3xl bg-white/70 p-5 shadow-lg border border-black/5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {getProductLabel(order.productType)} · {order.quantityBags} sacs
                    </h2>
                    <p className="text-sm text-gray-600">{getOrderVendorName(order, currentState)}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getBuyerOrderStatusClasses(order.status)}`}
                  >
                    {getBuyerOrderStatusLabel(order.status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-gray-50 p-3">
                    <p className="text-gray-500">Montant</p>
                    <p className="font-semibold text-gray-900">{formatCurrencyFc(order.totalAmountFc)} FC</p>
                  </div>
                  <div className="rounded-2xl bg-gray-50 p-3">
                    <p className="text-gray-500">Date</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onSelectOrder?.(order.id);
                    onNavigate?.(getBuyerOrderScreen(order.status));
                  }}
                  className="w-full rounded-2xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                >
                  {order.status === 'completed' ? <Wallet className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
                  Suivre cette commande
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl bg-white/70 p-6 shadow-lg border border-black/5"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-blue-100 p-3">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Aucune commande pour le moment</p>
                <p className="text-sm text-gray-600">
                  Vos prochaines commandes apparaitront ici avec leur statut de paiement et de livraison.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
