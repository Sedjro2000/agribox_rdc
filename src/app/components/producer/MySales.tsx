import { ArrowLeft, CheckCircle2, Clock3, Package, Pencil, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';
import { getOfferAvailableQuantity, getSellerOffers } from '@/features/offers/offer.selectors';
import { getSellerOrders } from '@/features/orders/order.selectors';
import { getSalesSummary } from '@/features/sales/sales.selectors';
import { formatCurrencyFc, getProductLabel } from '@/lib/utils/agribox-display';
import type { EscrowStatus, OfferStatus, Order, OrderStatus, Producer } from '@/types/agribox.types';

interface MySalesProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

function getOrderStatusLabel(status: OrderStatus) {
  switch (status) {
    case 'pending_payment':
      return 'En attente de paiement';
    case 'funds_locked':
      return 'Commande payee';
    case 'in_transit':
      return 'En transit';
    case 'delivered':
      return 'Reception confirmee';
    case 'completed':
      return 'Transaction terminee';
    case 'cancelled':
      return 'Annulee';
    default:
      return 'Brouillon';
  }
}

function getEscrowStatusLabel(status: EscrowStatus | undefined) {
  switch (status) {
    case 'locked':
      return 'Fonds bloques';
    case 'released':
      return 'Fonds liberes';
    case 'cancelled':
      return 'Escrow annule';
    default:
      return 'Escrow en attente';
  }
}

function getActionCopy(order: Order, escrowStatus: EscrowStatus | undefined) {
  if (order.status === 'funds_locked' && escrowStatus === 'locked') {
    return 'Confirmer l’expedition';
  }

  if (order.status === 'in_transit') {
    return 'En attente de confirmation acheteur';
  }

  if (order.status === 'completed' || escrowStatus === 'released') {
    return 'Transaction terminee';
  }

  if (order.status === 'delivered') {
    return 'Liberation des fonds en cours';
  }

  return 'Aucune action';
}

function getPrimaryBadge(order: Order, escrowStatus: EscrowStatus | undefined) {
  if (order.status === 'funds_locked' && escrowStatus === 'locked') {
    return 'Action requise';
  }

  if (order.status === 'in_transit') {
    return 'En transit';
  }

  if (order.status === 'completed' || escrowStatus === 'released') {
    return 'Fonds liberes';
  }

  return 'Suivi';
}

function getOfferStatusLabel(status: OfferStatus, availableQuantity: number) {
  if (status === 'sold_out' || availableQuantity <= 0) {
    return 'Epuisee';
  }

  if (status === 'closed') {
    return 'Fermee';
  }

  if (status === 'draft') {
    return 'Brouillon';
  }

  return 'Active';
}

export function MySales({ onNavigate, onChangeProfile }: MySalesProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer => user.id === currentState.activeUserId && user.role === 'producer',
  );

  if (!producer) {
    return null;
  }

  const sellerOffers = getSellerOffers(currentState, producer.id);
  const sellerOrders = getSellerOrders(currentState, producer.id);
  const salesSummary = getSalesSummary(currentState, producer.id);
  const activeMainOffer = sellerOffers.find(
    (offer) =>
      offer.productType === producer.mainProduct &&
      (offer.status === 'draft' || offer.status === 'published' || offer.status === 'sold_out'),
  );

  const handleConfirmShipment = async (orderId: string) => {
    const result = await demoApi.markDeliveryInTransit(orderId);

    if (!result.ok) {
      window.alert(result.error);
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <button
          onClick={() => onNavigate?.('dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour</span>
        </button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mes ventes</h1>
          <p className="text-gray-600">Vos offres publiees et les commandes recues</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="rounded-3xl bg-white/70 p-4 shadow-lg border border-black/5">
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Package className="w-4 h-4 text-emerald-600" />
              <span className="text-xs">Offres actives</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{salesSummary.activeOffers}</p>
          </div>
          <div className="rounded-3xl bg-white/70 p-4 shadow-lg border border-black/5">
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Clock3 className="w-4 h-4 text-amber-600" />
              <span className="text-xs">Commandes recues</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{salesSummary.receivedOrders}</p>
          </div>
          <div className="rounded-3xl bg-white/70 p-4 shadow-lg border border-black/5">
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <ShieldCheck className="w-4 h-4 text-orange-600" />
              <span className="text-xs">Fonds bloques</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrencyFc(salesSummary.escrowLockedAmountFc)} FC
            </p>
          </div>
          <div className="rounded-3xl bg-white/70 p-4 shadow-lg border border-black/5">
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Wallet className="w-4 h-4 text-blue-600" />
              <span className="text-xs">Fonds liberes</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrencyFc(salesSummary.escrowReleasedAmountFc)} FC
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] p-5 shadow-xl"
        >
          <p className="text-sm text-blue-200 mb-1">Revenus generes</p>
          <p className="text-3xl font-semibold text-white">
            {formatCurrencyFc(salesSummary.generatedRevenueFc)} FC
          </p>
        </motion.div>

        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Mes offres</h2>
            <button
              onClick={() => onNavigate?.('create-offer')}
              className="rounded-xl bg-emerald-500 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-600 transition-all"
            >
              {activeMainOffer ? "Mettre a jour l'offre" : 'Nouvelle offre'}
            </button>
          </div>

          {sellerOffers.length > 0 ? (
            sellerOffers.map((offer) => {
              const availableQuantity = getOfferAvailableQuantity(currentState, offer.id);
              const receivedOrders = sellerOrders.filter((order) => order.offerId === offer.id).length;
              const offerStatusLabel = getOfferStatusLabel(offer.status, availableQuantity);

              return (
                <div
                  key={offer.id}
                  className="rounded-3xl bg-white/70 p-5 shadow-lg border border-black/5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {getProductLabel(offer.productType)}
                      </h3>
                      <p className="text-sm text-gray-600">{offer.location}</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                      {offerStatusLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Quantite</p>
                      <p className="font-semibold text-gray-900">{offer.quantityBags} sacs</p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Disponible</p>
                      <p className="font-semibold text-gray-900">
                        {availableQuantity} sacs
                        {availableQuantity <= 0 ? ' · stock termine' : ''}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Prix</p>
                      <p className="font-semibold text-gray-900">
                        {formatCurrencyFc(offer.unitPriceFc)} FC / sac
                      </p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Commandes</p>
                      <p className="font-semibold text-gray-900">{receivedOrders}</p>
                    </div>
                  </div>

                  {offer.status === 'draft' || offer.status === 'published' || offer.status === 'sold_out' ? (
                    <button
                      onClick={() => onNavigate?.('create-offer')}
                      className="w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-gray-900 border border-black/10 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Pencil className="w-4 h-4" />
                      Modifier l'offre
                    </button>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="rounded-3xl bg-white/70 p-5 shadow-lg border border-black/5 text-sm text-gray-600">
              Aucune offre creee pour le moment.
            </div>
          )}
        </motion.section>

        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Commandes recues</h2>
            {sellerOrders.some((order) => order.status === 'in_transit') ? (
              <span className="rounded-xl bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 border border-blue-200">
                Des commandes sont en transit
              </span>
            ) : null}
          </div>

          {sellerOrders.length > 0 ? (
            sellerOrders.map((order) => {
              const buyer = currentState.users.find((user) => user.id === order.buyerId);
              const escrow = currentState.escrowTransactions.find((item) => item.orderId === order.id);
              const actionCopy = getActionCopy(order, escrow?.status);
              const primaryBadge = getPrimaryBadge(order, escrow?.status);
              const canConfirmShipment =
                order.status === 'funds_locked' && escrow?.status === 'locked';

              return (
                <div
                  key={order.id}
                  className="rounded-3xl bg-white/70 p-5 shadow-lg border border-black/5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{buyer?.name ?? 'Acheteur'}</h3>
                      <p className="text-sm text-gray-600">
                        {getProductLabel(order.productType)} · {order.quantityBags} sacs
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                      {primaryBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Montant</p>
                      <p className="font-semibold text-gray-900">
                        {formatCurrencyFc(order.totalAmountFc)} FC
                      </p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Statut commande</p>
                      <p className="font-semibold text-gray-900">{getOrderStatusLabel(order.status)}</p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Statut escrow</p>
                      <p className="font-semibold text-gray-900">
                        {getEscrowStatusLabel(escrow?.status)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-gray-50 p-3">
                      <p className="text-gray-500">Action</p>
                      <p className="font-semibold text-gray-900">{actionCopy}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {escrow?.status === 'locked' ? (
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
                        Fonds bloques
                      </span>
                    ) : null}
                    {order.status === 'in_transit' ? (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        En transit
                      </span>
                    ) : null}
                    {escrow?.status === 'released' ? (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                        Fonds liberes
                      </span>
                    ) : null}
                    {canConfirmShipment ? (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        Action requise
                      </span>
                    ) : null}
                  </div>

                  {canConfirmShipment ? (
                    <button
                      onClick={() => void handleConfirmShipment(order.id)}
                      className="w-full rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Truck className="w-4 h-4" />
                      Confirmer l’expedition
                    </button>
                  ) : (
                    <div className="rounded-2xl bg-gray-50 px-4 py-3 text-sm text-gray-600">
                      {actionCopy}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="rounded-3xl bg-white/70 p-5 shadow-lg border border-black/5 text-sm text-gray-600">
              Aucune commande recue pour le moment.
            </div>
          )}
        </motion.section>

        {sellerOrders.some((order) => order.status === 'completed') ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-3xl bg-emerald-50 p-5 border border-emerald-200"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-emerald-900">Transactions finalisees</p>
                <p className="text-xs text-emerald-700">
                  Les fonds liberes alimentent votre historique et votre score de credit.
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
