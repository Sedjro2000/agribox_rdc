import { CheckCircle, TrendingUp, Building2, Sparkles } from 'lucide-react';
import { DemoHeader } from '../producer/DemoHeader';
import { motion } from 'motion/react';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface CreditApprovedProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function CreditApproved({ onNavigate, onChangeProfile }: CreditApprovedProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const latestRequest = currentState.creditRequests
    .filter((request) => request.producerId === producer?.id)
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))[0];
  const amount = latestRequest?.amountFc ?? 0;
  const monthlyPayment = amount > 0 ? Math.round((amount * 1.112) / 6) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-140px)]">
        <div className="w-full space-y-8">

          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-3xl" />
              <div className="relative p-6 rounded-full bg-emerald-500 shadow-2xl shadow-emerald-500/50">
                <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 border border-emerald-300 mb-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">
                {latestRequest?.status === 'pre_approved' ? 'Crédit pré-approuvé' : 'Demande enregistrée'}
              </span>
            </div>
            <h1 className="text-3xl font-semibold text-gray-900">Félicitations !</h1>
            <p className="text-lg text-gray-600">
              {latestRequest
                ? `Votre demande de ${latestRequest.amountFc.toLocaleString('fr-FR')} FC est enregistrée`
                : 'Votre demande est validée'}
            </p>
          </motion.div>

          {/* Amount Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
          >
            <div className="text-center">
              <p className="text-sm text-emerald-100 mb-2">Montant pré-approuvé</p>
              <p className="text-6xl font-bold text-white mb-1">{amount.toLocaleString()}</p>
              <p className="text-2xl text-emerald-100">Francs congolais</p>
            </div>
          </motion.div>

          {/* Partner Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="p-4 rounded-2xl bg-blue-100">
                <Building2 className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Partenaire financier</h3>
                <p className="text-sm text-gray-600">Institution de Microfinance</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
                <span className="text-sm text-gray-600">Taux d'intérêt</span>
                <span className="font-semibold text-gray-900">5.2% / mois</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
                <span className="text-sm text-gray-600">Durée</span>
                <span className="font-semibold text-gray-900">6 mois</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
                <span className="text-sm font-medium text-gray-700">Remboursement mensuel</span>
                <div className="text-right">
                  <p className="text-xl font-bold text-emerald-600">{monthlyPayment.toLocaleString('fr-FR')}</p>
                  <p className="text-xs text-gray-600">FC / mois</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AgriBox Advantage */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Avantage AgriBox</h3>
                <p className="text-sm text-blue-200">
                  Votre activité enregistrée sur AgriBox renforce votre accès au financement
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Score de crédit basé sur données réelles</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Traçabilité complète de votre activité</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Pas de garantie physique requise</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Processus 100% digitalisé et rapide</span>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
          >
            <p className="text-sm text-blue-900 font-medium mb-1">Prochaines étapes</p>
            <p className="text-sm text-blue-700">
              Un agent IMF vous contactera sous 48h pour finaliser le déblocage des fonds
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="space-y-3"
          >
            <button
              onClick={() => onNavigate?.('dashboard')}
              className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all text-lg"
            >
              Retour au dashboard
            </button>

            <button
              onClick={() => onNavigate?.('wallet')}
              className="w-full px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-md text-gray-900 font-medium border border-black/10 hover:bg-white/80 transition-all"
            >
              Voir mon portefeuille
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
