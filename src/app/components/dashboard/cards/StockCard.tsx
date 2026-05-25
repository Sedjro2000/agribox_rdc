import { Package, MapPin, Calendar, TrendingUp } from 'lucide-react';

export function StockCard() {
  return (
    <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-sm">
          <Package className="w-6 h-6 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-white mb-1">Stock de Manioc</h4>
              <p className="text-sm text-emerald-100">Récolte du 10 Mai 2026</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
              <TrendingUp className="w-3 h-3" />
              Disponible
            </span>
          </div>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Package className="w-4 h-4" />
              <span>Quantité: 1,200 kg</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="w-4 h-4" />
              <span>Kinshasa, RDC</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Calendar className="w-4 h-4" />
              <span>Date limite: 25 Mai 2026</span>
            </div>
          </div>

          {/* Price */}
          <div className="pt-3 border-t border-white/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/80">Prix unitaire</span>
              <span className="text-xl font-semibold text-white">$2.50/kg</span>
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-white/70">Valeur totale</span>
              <span className="text-sm font-medium text-white">$3,000</span>
            </div>
          </div>

          {/* Action */}
          <button className="mt-4 w-full px-4 py-2.5 rounded-xl bg-white text-emerald-600 font-medium hover:bg-white/90 transition-all text-sm">
            Mettre en vente
          </button>
        </div>
      </div>
    </div>
  );
}
