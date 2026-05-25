import { MapPin, Sprout, Calendar, CheckCircle, ArrowLeft, TrendingUp } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import type { Producer } from '@/types/agribox.types';
import { getProducerHarvests } from '@/features/harvests/harvest.selectors';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface MyFieldProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function MyField({ onNavigate, onChangeProfile }: MyFieldProps) {
  const currentState = useDemoResourceState();
  const producer = currentState.users.find(
    (user): user is Producer =>
      user.id === currentState.activeUserId && user.role === 'producer',
  );
  const producerHarvests = producer ? getProducerHarvests(currentState, producer.id) : [];
  const activities = producerHarvests
    .slice()
    .sort((left, right) => right.harvestedAt.localeCompare(left.harvestedAt))
    .map((harvest) => ({
      name: 'Récolte déclarée',
      date: new Date(harvest.harvestedAt).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    }));
  const estimatedYield = producer
    ? `${Math.round(producerHarvests.reduce((total, harvest) => total + harvest.quantityBags, 0) / Math.max(producer.fieldSizeHectares, 1))} sacs/ha`
    : '0 sacs/ha';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <DemoHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">

        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mon Champ</h1>
          <p className="text-gray-600">Informations et activités</p>
        </motion.div>

        {/* Field Hero Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-xl shadow-green-500/25"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm text-green-100 mb-2">Champ principal</p>
              <h2 className="text-3xl font-semibold text-white mb-2">{producer?.fieldName ?? 'Champ principal'}</h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                <CheckCircle className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">Production vérifiée</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
              <Sprout className="w-8 h-8 text-white" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
              <p className="text-xs text-green-100 mb-1">Superficie</p>
              <p className="text-2xl font-semibold text-white">{producer?.fieldSizeHectares ?? 0} ha</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
              <p className="text-xs text-green-100 mb-1">Culture</p>
              <p className="text-2xl font-semibold text-white">Maïs</p>
            </div>
          </div>
        </motion.div>

        {/* Field Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg space-y-4"
        >
          <h3 className="font-semibold text-gray-900">Informations du champ</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <Sprout className="w-5 h-5 text-emerald-600" />
                </div>
              <span className="text-sm text-gray-600">Producteur</span>
              </div>
              <span className="font-semibold text-gray-900">{producer?.name ?? 'Producteur'}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-100">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
              <span className="text-sm text-gray-600">Localisation</span>
              </div>
              <span className="font-semibold text-gray-900">{producer?.location ?? 'Non disponible'}</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-100">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-sm text-gray-600">Rendement estimé</span>
              </div>
              <span className="font-semibold text-gray-900">{estimatedYield}</span>
            </div>
          </div>
        </motion.div>

        {/* Activities */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Activités récentes</h3>

          <div className="space-y-3">
            {activities.length > 0 ? activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100"
              >
                <div className="p-2 rounded-xl bg-emerald-100">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{activity.name}</p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-600 mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activity.date}</span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-sm text-gray-600">
                Aucune activité enregistrée pour le moment.
              </div>
            )}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button
            onClick={() => onNavigate?.('declare-harvest')}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <Sprout className="w-6 h-6" />
            Déclarer une récolte
          </button>
        </motion.div>

      </div>
    </div>
  );
}
