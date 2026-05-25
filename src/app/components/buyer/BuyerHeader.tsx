import { ShoppingCart, ArrowLeftRight } from 'lucide-react';
import { useDemoSession } from '@/lib/api/demo-state';

interface BuyerHeaderProps {
  onChangeProfile?: () => void;
  onNavigateMyOrders?: () => void;
}

export function BuyerHeader({ onChangeProfile, onNavigateMyOrders }: BuyerHeaderProps) {
  const { activeUser } = useDemoSession();

  return (
    <div className="bg-white/60 backdrop-blur-md border-b border-black/5 sticky top-0 z-20">
      <div className="max-w-md mx-auto px-4 py-3">
        {/* Mode Démo Badge */}
        <div className="flex items-center justify-center mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-200">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-700">Mode Démo</span>
          </div>
        </div>

        {/* Active Profile */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-100">
              <ShoppingCart className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {activeUser?.name ?? 'Profil inconnu'}
              </p>
              <p className="text-xs text-gray-600">
                {activeUser?.role === 'buyer'
                  ? 'Acheteuse'
                  : activeUser?.role === 'producer'
                  ? 'Producteur'
                  : activeUser?.role === 'admin'
                  ? 'Admin'
                  : 'Démo'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onNavigateMyOrders ? (
              <button
                onClick={onNavigateMyOrders}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 hover:bg-blue-100 transition-all text-xs font-medium"
              >
                Mes commandes
              </button>
            ) : null}

            <button
              onClick={onChangeProfile}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/60 border border-black/5 text-gray-700 hover:bg-white transition-all text-xs font-medium"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Changer de profil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
