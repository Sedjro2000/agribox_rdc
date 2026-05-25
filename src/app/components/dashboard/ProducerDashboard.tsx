import { Sprout, TrendingUp, Package, DollarSign, Shield, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import { StockCard } from './cards/StockCard';
import { EscrowCard } from './cards/EscrowCard';
import { CreditScoreCard } from './cards/CreditScoreCard';

export function ProducerDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">

      {/* Header */}
      <div className="bg-white/60 backdrop-blur-md border-b border-black/5 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">Bonjour, Jean</h2>
              <p className="text-sm text-gray-600">Producteur AgriBox</p>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-100">
              <Sprout className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-6 py-6 space-y-6">

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-emerald-600" />
              <span className="text-xs text-gray-600">Stock Total</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">2,450</p>
            <p className="text-xs text-gray-500">kg disponibles</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span className="text-xs text-gray-600">Revenus</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">$12.5K</p>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +18% ce mois
            </p>
          </div>
        </div>

        {/* Credit Score */}
        <CreditScoreCard />

        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Activité Récente</h3>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              Voir tout
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stock Card */}
          <StockCard />

          {/* Escrow Transaction */}
          <EscrowCard />

          {/* Completed Transaction */}
          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-emerald-100">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">Vente Complétée</h4>
                    <p className="text-sm text-gray-600">Maïs - 300 kg</p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
                    <CheckCircle className="w-3 h-3" />
                    Complété
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Paiement reçu</span>
                  <span className="font-semibold text-emerald-600">+$750</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Il y a 2 jours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-4">
          <button className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-medium shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
            <Sprout className="w-5 h-5" />
            Déclarer une nouvelle récolte
          </button>

          <button className="w-full px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-md text-gray-900 font-medium border border-black/10 hover:bg-white/80 transition-all flex items-center justify-center gap-2">
            <Package className="w-5 h-5" />
            Voir mon inventaire
          </button>
        </div>

      </div>
    </div>
  );
}
