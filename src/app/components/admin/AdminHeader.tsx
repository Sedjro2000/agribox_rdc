import { BarChart3, ArrowLeftRight, Calendar } from 'lucide-react';
import { useDemoSession } from '@/lib/api/demo-state';

interface AdminHeaderProps {
  onChangeProfile?: () => void;
}

export function AdminHeader({ onChangeProfile }: AdminHeaderProps) {
  const { activeUser } = useDemoSession();

  return (
    <div className="bg-white/60 backdrop-blur-md border-b border-black/5 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Mode Démo Badge */}
        <div className="flex items-center justify-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-200">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-700">Mode Démo</span>
          </div>
        </div>

        {/* Header Content */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 shadow-lg">
              <BarChart3 className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">AgriBox Admin</h1>
              <div className="flex items-center gap-3 mt-1">
                <p className="text-sm text-gray-600">{activeUser?.name ?? 'Vue Investisseur'}</p>
                <span className="text-gray-400">•</span>
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date().toLocaleDateString('fr-FR', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onChangeProfile}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/60 border border-black/5 text-gray-700 hover:bg-white transition-all text-sm font-medium shadow-lg"
          >
            <ArrowLeftRight className="w-4 h-4" />
            Changer de profil
          </button>
        </div>
      </div>
    </div>
  );
}
