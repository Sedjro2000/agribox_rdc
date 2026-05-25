import { User, MapPin, TrendingUp, DollarSign, ArrowLeft, FileText, CheckCircle, Send } from 'lucide-react';
import { DemoHeader } from '../producer/DemoHeader';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { calculateCreditScore } from '@/features/credit-score/credit-score.service';
import { getProducerAvailableStock, getProducerTotalDeclaredStock } from '@/features/harvests/harvest.selectors';
import { getProducerOrders } from '@/features/orders/order.selectors';
import {
  createCreditRequestSchema,
  type CreditRequestFormValues,
} from '@/lib/validators/credit-request.schema';
import {
  DEFAULT_CREDIT_PURPOSE,
  DEFAULT_CREDIT_RANGE,
  formatCreditRangeLabel,
  getProducerRoleLabel,
} from '@/lib/utils/agribox-display';
import type { Producer } from '@/types/agribox.types';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface CreditRequestProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function CreditRequest({ onNavigate, onChangeProfile }: CreditRequestProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer => user.id === currentState.activeUserId && user.role === 'producer',
  );
  const scoreModel = producer
    ? calculateCreditScore(currentState, producer.id)
    : {
        score: 0,
        maxScore: 100,
        level: 'red' as const,
        eligibleForCredit: false,
      };
  const totalStock = producer ? getProducerTotalDeclaredStock(currentState, producer.id) : 0;
  const availableStock = producer ? getProducerAvailableStock(currentState, producer.id) : 0;
  const completedOrders = producer
    ? getProducerOrders(currentState, producer.id).filter((order) => order.status === 'completed')
    : [];
  const totalRevenue = completedOrders.reduce((total, order) => total + order.totalAmountFc, 0);
  const recommendedMinFc = DEFAULT_CREDIT_RANGE.minFc;
  const recommendedMaxFc = DEFAULT_CREDIT_RANGE.maxFc;

  const [errorMessage, setErrorMessage] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreditRequestFormValues>({
    resolver: zodResolver(createCreditRequestSchema(recommendedMinFc, recommendedMaxFc)),
    defaultValues: {
      amountFc: 500000,
      purpose: DEFAULT_CREDIT_PURPOSE,
    },
  });
  const handleCreateCreditRequest = async ({ amountFc, purpose }: CreditRequestFormValues) => {
    if (!producer) {
      setErrorMessage('Aucun producteur actif trouvé.');
      return;
    }

    const result = await demoApi.createCreditRequest({
      producerId: producer.id,
      amountFc,
      purpose,
    });

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    onNavigate?.('credit-approved');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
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
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Demande de microcrédit</h1>
          <p className="text-gray-600">Financez votre activité agricole</p>
        </motion.div>

        {/* Applicant Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Informations du demandeur</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <User className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Nom</span>
              </div>
              <span className="font-semibold text-gray-900">{producer?.name ?? 'Producteur'}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-green-100">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Activité</span>
              </div>
              <span className="font-semibold text-gray-900">
                {producer ? getProducerRoleLabel(producer.mainProduct) : 'Producteur'}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-100">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Localisation</span>
              </div>
              <span className="font-semibold text-gray-900">{producer?.location ?? 'Non disponible'}</span>
            </div>
          </div>
        </motion.div>

        {/* Credit Score */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/25"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-emerald-100 mb-1">Score de crédit AgriBox</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-white">{scoreModel.score}</span>
                <span className="text-xl text-white/80 mb-1">/ 100</span>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-sm">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30">
            <CheckCircle className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">
              {scoreModel.eligibleForCredit ? 'Éligible au microcrédit' : 'Éligibilité insuffisante'}
            </span>
          </div>
        </motion.div>

        {/* Loan Amount */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <label className="block text-sm font-medium text-gray-700 mb-3">Montant demandé</label>
          <div className="relative mb-4">
            <input
              type="number"
              {...register('amountFc', { valueAsNumber: true })}
              className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-emerald-300 focus:border-emerald-500 focus:outline-none text-3xl font-semibold text-gray-900 transition-all"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <span className="text-xl font-medium text-gray-500">FC</span>
            </div>
          </div>
          {errors.amountFc ? (
            <p className="mb-4 text-sm text-red-700">{errors.amountFc.message}</p>
          ) : null}

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
            <p className="text-xs text-blue-900">
              Montant recommandé basé sur votre score : {formatCreditRangeLabel(recommendedMinFc, recommendedMaxFc)}
            </p>
          </div>
        </motion.div>

        {/* Purpose */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <label className="block text-sm font-medium text-gray-700 mb-3">Objet du crédit</label>
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-emerald-100">
                <FileText className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <textarea
                  {...register('purpose')}
                  rows={3}
                  className="w-full resize-none rounded-xl bg-white px-4 py-3 text-sm font-medium text-gray-900 outline-none border border-emerald-200 focus:border-emerald-500"
                />
                <p className="mt-2 text-sm text-gray-600">Semences, engrais, équipement</p>
              </div>
            </div>
          </div>
          {errors.purpose ? (
            <p className="mt-3 text-sm text-red-700">{errors.purpose.message}</p>
          ) : null}
        </motion.div>

        {/* Supporting Data */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-purple-100">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Données utilisées pour l'évaluation</h3>
              <p className="text-sm text-gray-700">Votre activité AgriBox comme garantie</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-purple-600" />
              <span>Récolte vérifiée : {totalStock} sacs de maïs</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-purple-600" />
              <span>Stock actuel : {availableStock} sacs disponibles</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-purple-600" />
              <span>Ventes réussies : {totalRevenue.toLocaleString('fr-FR')} FC</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-purple-600" />
              <span>{completedOrders.length} transaction(s) sécurisée(s) validée(s)</span>
            </div>
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200"
        >
          <div className="flex items-start gap-3">
            <DollarSign className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-emerald-900">
              Votre demande sera traitée par nos partenaires financiers IMF dans un délai de 48h
            </p>
          </div>
        </motion.div>

        {errorMessage ? (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <button
            onClick={handleSubmit(handleCreateCreditRequest)}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <Send className="w-6 h-6" />
            Envoyer la demande
          </button>
        </motion.div>

      </div>
    </div>
  );
}
