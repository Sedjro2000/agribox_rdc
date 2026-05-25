import { Sprout, ShoppingCart, BarChart3, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { getProducerRoleLabel } from '@/lib/utils/agribox-display';

const profiles = [
  {
    id: 'producer',
    name: 'Jean Ilunga',
    role: getProducerRoleLabel('maize'),
    location: 'Kalemie, RDC',
    description: 'Gérer mes récoltes, stocks et ventes',
    icon: Sprout,
    color: 'emerald',
    gradient: 'from-emerald-500 to-green-600',
    buttonText: 'Entrer comme Producteur',
  },
  {
    id: 'buyer',
    name: 'Marie K.',
    role: 'Acheteuse grossiste',
    location: 'Lubumbashi, RDC',
    description: 'Acheter des produits agricoles en toute sécurité',
    icon: ShoppingCart,
    color: 'blue',
    gradient: 'from-blue-500 to-indigo-600',
    buttonText: 'Entrer comme Acheteur',
  },
  {
    id: 'admin',
    name: 'Vue Investisseur',
    role: 'Supervision AgriBox',
    location: 'Dashboard Analytics',
    description: 'Vue complète de la plateforme et métriques',
    icon: BarChart3,
    color: 'purple',
    gradient: 'from-purple-500 to-violet-600',
    buttonText: 'Entrer comme Admin',
  },
];

interface ProfileSelectorProps {
  onSelectProfile?: (profileId: string) => void;
}

export function ProfileSelector({ onSelectProfile }: ProfileSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 relative">

      {/* Demo Badge Header */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="flex justify-center pt-6">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-black/5 shadow-lg"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium text-gray-700">Mode Démo</span>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-6 pt-24">
        <div className="w-full max-w-lg space-y-10">

          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center space-y-3"
          >
            <h1 className="text-4xl font-semibold text-gray-900">Choisir un profil de démonstration</h1>
            <p className="text-lg text-gray-600">Simulez le parcours complet AgriBox</p>
          </motion.div>

          {/* Profile Cards */}
          <div className="space-y-5">
            {profiles.map((profile, index) => (
              <motion.div
                key={profile.id}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl hover:shadow-2xl transition-all">

                  {/* Profile Info */}
                  <div className="flex items-start gap-4 mb-5">
                    {/* Icon */}
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${profile.gradient} shadow-lg flex-shrink-0`}>
                      <profile.icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{profile.name}</h3>
                      <p className="text-sm font-medium text-gray-700 mb-2">{profile.role}</p>
                      <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{profile.location}</span>
                      </div>
                      <p className="text-sm text-gray-600">{profile.description}</p>
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => onSelectProfile?.(profile.id)}
                    className={`w-full px-6 py-3.5 rounded-2xl bg-gradient-to-r ${profile.gradient} text-white font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2`}
                  >
                    <span>{profile.buttonText}</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center space-y-2"
          >
            <p className="text-sm text-gray-600">
              Chaque profil présente une vue complète du parcours utilisateur
            </p>
            <p className="text-xs text-gray-500">
              Prototype pour investisseurs et partenaires
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
