import { TrendingUp, Sprout, ShoppingBag, Shield, Users, ArrowLeft, CheckCircle } from 'lucide-react';
import { DemoHeader } from '../producer/DemoHeader';
import { motion } from 'motion/react';
import { calculateCreditScore } from '@/features/credit-score/credit-score.service';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface CreditScoreDetailProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function CreditScoreDetail({ onNavigate, onChangeProfile }: CreditScoreDetailProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user) => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const scoreModel = producer
    ? calculateCreditScore(currentState, producer.id)
    : {
        score: 0,
        maxScore: 100,
        level: 'red' as const,
        eligibleForCredit: false,
        factors: {
          productionRegularity: 0,
          verifiedStock: 0,
          completedTransactions: 0,
          escrowReliability: 0,
        },
      };
  const scoreBreakdown = [
    {
      category: 'Régularité de production',
      score: scoreModel.factors.productionRegularity,
      maxScore: 30,
      icon: Sprout,
      color: 'emerald',
      description: 'Fréquence et qualité des récoltes déclarées',
    },
    {
      category: 'Volume de ventes réelles',
      score: scoreModel.factors.completedTransactions,
      maxScore: 30,
      icon: ShoppingBag,
      color: 'blue',
      description: 'Transactions vérifiées sur la marketplace',
    },
    {
      category: 'Indice de fiabilité',
      score: scoreModel.factors.escrowReliability,
      maxScore: 20,
      icon: Shield,
      color: 'purple',
      description: 'Paiements reçus, livraisons confirmées',
    },
    {
      category: 'Stock vérifié',
      score: scoreModel.factors.verifiedStock,
      maxScore: 20,
      icon: Users,
      color: 'orange',
      description: 'Récoltes et stock exploitables dans le profil financier',
    },
  ];

  const totalScore = scoreBreakdown.reduce((acc, item) => acc + item.score, 0);
  const totalMaxScore = scoreBreakdown.reduce((acc, item) => acc + item.maxScore, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('wallet')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour au portefeuille</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Détail du score crédit</h1>
          <p className="text-gray-600">Données agricoles transformées en profil financier</p>
        </motion.div>

        {/* Total Score */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
        >
          <div className="text-center">
            <p className="text-sm text-blue-200 mb-2">Score total</p>
            <div className="flex items-end justify-center gap-3 mb-4">
              <span className="text-6xl font-bold text-white">{totalScore}</span>
              <span className="text-3xl text-blue-200 mb-2">/ {totalMaxScore}</span>
            </div>

            <div className="h-3 bg-white/20 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                style={{ width: `${(totalScore / totalMaxScore) * 100}%` }}
              />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-medium text-white">
                {scoreModel.level === 'green'
                  ? 'Niveau A - Éligible'
                  : scoreModel.level === 'orange'
                  ? 'Niveau B - En progression'
                  : 'Niveau C - À renforcer'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Score Breakdown */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Décomposition du score</h3>

          {scoreBreakdown.map((item, index) => {
            const percentage = (item.score / item.maxScore) * 100;

            return (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-5 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-2xl bg-${item.color}-100 flex-shrink-0`}>
                    <item.icon className={`w-6 h-6 text-${item.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{item.category}</h4>
                    <p className="text-xs text-gray-600">{item.description}</p>
                  </div>
                </div>

                {/* Score */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Score obtenu</span>
                    <span className="text-xl font-bold text-gray-900">
                      {item.score} <span className="text-sm font-normal text-gray-600">/ {item.maxScore}</span>
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full transition-all duration-1000`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className="text-xs text-right text-gray-600">{percentage.toFixed(0)}%</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Data Sources */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-emerald-100">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Avantage AgriBox</h3>
              <p className="text-sm text-gray-700">
                Les données de production et de vente renforcent votre profil financier
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Champs et récoltes enregistrés</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Stocks vérifiés en temps réel</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Transactions Escrow sécurisées</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Historique de paiements tracé</span>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <button
            onClick={() => onNavigate?.('credit-request')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <TrendingUp className="w-6 h-6" />
            Demander un crédit
          </button>
        </motion.div>

      </div>
    </div>
  );
}
