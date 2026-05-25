import { Shield, Clock, User, DollarSign, AlertCircle } from 'lucide-react';

export function EscrowCard() {
  return (
    <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-md border border-orange-200 shadow-xl">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="p-3 rounded-2xl bg-orange-100">
          <Shield className="w-6 h-6 text-orange-600" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Transaction Sécurisée</h4>
              <p className="text-sm text-gray-600">Riz - 500 kg</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-medium">
              <Clock className="w-3 h-3" />
              En Escrow
            </span>
          </div>

          {/* Escrow Info */}
          <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100 mb-4 space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Fonds bloqués en sécurité</span>
            </div>
            <p className="text-xs text-orange-700">
              Les fonds de l'acheteur sont sécurisés. Vous recevrez le paiement après livraison confirmée.
            </p>
          </div>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <User className="w-4 h-4" />
                <span>Acheteur</span>
              </div>
              <span className="font-medium text-gray-900">Marie K.</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span>Montant</span>
              </div>
              <span className="font-semibold text-gray-900">$1,250</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Livraison prévue</span>
              </div>
              <span className="text-gray-900">18 Mai 2026</span>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Étape actuelle</span>
              <span>2/3</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
            </div>
            <div className="flex items-start gap-2 pt-2">
              <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-700">
                En attente de confirmation de livraison
              </p>
            </div>
          </div>

          {/* Action */}
          <button className="mt-4 w-full px-4 py-2.5 rounded-xl bg-orange-500 text-white font-medium hover:bg-orange-600 transition-all text-sm shadow-lg shadow-orange-500/20">
            Confirmer la livraison
          </button>
        </div>
      </div>
    </div>
  );
}
