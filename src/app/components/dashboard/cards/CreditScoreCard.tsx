import { TrendingUp, Shield, CheckCircle, ArrowUpRight } from 'lucide-react';

export function CreditScoreCard() {
  const score = 782;
  const maxScore = 850;
  const percentage = (score / maxScore) * 100;

  return (
    <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm text-blue-200 mb-1">Score de Crédit AgriBox</h3>
            <p className="text-xs text-blue-300/70">Basé sur vos transactions</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-sm">
            <Shield className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Score */}
        <div className="mb-6">
          <div className="flex items-end gap-3 mb-2">
            <span className="text-5xl font-semibold text-white">{score}</span>
            <span className="text-xl text-blue-200 mb-1.5">/ {maxScore}</span>
          </div>

          {/* Progress bar */}
          <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-1000 shadow-lg shadow-emerald-500/50"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Status badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-100">Excellent</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="p-3 rounded-xl bg-white/5 backdrop-blur-sm">
            <p className="text-xs text-blue-300 mb-1">Transactions</p>
            <p className="text-lg font-semibold text-white">24</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 backdrop-blur-sm">
            <p className="text-xs text-blue-300 mb-1">Taux réussite</p>
            <p className="text-lg font-semibold text-white">98%</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 backdrop-blur-sm">
            <p className="text-xs text-blue-300 mb-1">Évolution</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <p className="text-lg font-semibold text-emerald-400">+12</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="p-2 rounded-lg bg-emerald-500/20">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-white mb-1">Avantages débloqués</h4>
              <p className="text-xs text-blue-200">Avec votre score excellent :</p>
            </div>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-xs text-blue-100">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              Accès au crédit agricole jusqu'à $10,000
            </li>
            <li className="flex items-center gap-2 text-xs text-blue-100">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              Taux d'intérêt préférentiel: 5.2%
            </li>
            <li className="flex items-center gap-2 text-xs text-blue-100">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              Priorité dans les transactions
            </li>
          </ul>
        </div>

        {/* CTA */}
        <button className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium hover:bg-white/15 transition-all flex items-center justify-center gap-2 text-sm">
          Demander un crédit agricole
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
