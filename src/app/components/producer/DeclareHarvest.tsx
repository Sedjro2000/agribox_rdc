import { Sprout, Package, MapPin, Calendar, ArrowLeft, CheckCircle } from 'lucide-react';
import { DemoHeader } from './DemoHeader';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { harvestSchema, type HarvestFormValues } from '@/lib/validators/harvest.schema';
import { getProductLabel } from '@/lib/utils/agribox-display';
import type { Producer } from '@/types/agribox.types';
import { demoApi } from '@/lib/api/demo-api';
import { useDemoResourceState } from '@/lib/api/demo-state';

interface DeclareHarvestProps {
  onNavigate?: (screen: string) => void;
  onChangeProfile?: () => void;
}

export function DeclareHarvest({ onNavigate, onChangeProfile }: DeclareHarvestProps) {
  const currentState = useDemoResourceState();
  const [errorMessage, setErrorMessage] = useState('');
  const producer = currentState.users.find(
    (user): user is Producer =>
      user.id === currentState.activeUserId && user.role === 'producer',
  );
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HarvestFormValues>({
    resolver: zodResolver(harvestSchema),
    defaultValues: {
      quantityBags: undefined,
    },
  });
  const quantity = watch('quantityBags');

  const handleValidate = async ({ quantityBags }: HarvestFormValues) => {
    if (!producer) {
      setErrorMessage('Aucun producteur actif trouvé pour déclarer une récolte.');
      return;
    }

    const result = await demoApi.declareHarvest({
      producerId: producer.id,
      productType: producer.mainProduct,
      quantityBags,
      bagWeightKg: producer.bagWeightKg,
      harvestedAt: new Date().toISOString(),
      fieldName: producer.fieldName,
      location: producer.location,
      status: 'verified',
    });

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setErrorMessage('');
    reset({ quantityBags: undefined });
    onNavigate?.('harvest-success');
  };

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
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Déclarer une récolte</h1>
          <p className="text-gray-600">Ajoutez votre production à votre stock</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-5"
        >

          {/* Product */}
          <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <label className="block text-sm font-medium text-gray-700 mb-3">Produit</label>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
              <div className="p-3 rounded-xl bg-emerald-100">
                <Sprout className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {producer ? getProductLabel(producer.mainProduct) : 'Produit'}
                </p>
                <p className="text-sm text-gray-600">Culture principale du producteur</p>
              </div>
            </div>
          </div>

          {/* Quantity */}
          <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <label className="block text-sm font-medium text-gray-700 mb-3">Quantité récoltée</label>
            <div className="relative">
              <input
                type="number"
                min="1"
                {...register('quantityBags', { valueAsNumber: true })}
                className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-3xl font-semibold text-gray-900 transition-all"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2">
                <span className="text-xl font-medium text-gray-500">sacs</span>
              </div>
            </div>
            {errors.quantityBags ? (
              <p className="mt-3 text-sm text-red-700">{errors.quantityBags.message}</p>
            ) : null}
            <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
              <Package className="w-4 h-4" />
              <span>1 sac ≈ 50 kg</span>
            </div>
          </div>

          {/* Field */}
          <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <label className="block text-sm font-medium text-gray-700 mb-3">Champ lié</label>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-green-50 border-2 border-green-200">
              <div className="p-3 rounded-xl bg-green-100">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{producer?.fieldName ?? 'Champ principal'}</p>
                <p className="text-sm text-gray-600">
                  {producer?.location ?? 'Localisation inconnue'} • {producer?.fieldSizeHectares ?? 0} hectares
                </p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>

          {/* Date */}
          <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-lg">
            <label className="block text-sm font-medium text-gray-700 mb-3">Date de récolte</label>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border-2 border-gray-200">
              <div className="p-3 rounded-xl bg-gray-100">
                <Calendar className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {new Date().toLocaleDateString('fr-FR', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <p className="text-sm text-gray-600">Récolte du jour</p>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-5 rounded-3xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200"
        >
          <p className="text-sm text-gray-700 mb-2">Récapitulatif</p>
          <p className="text-lg font-semibold text-gray-900">
            <span className="text-3xl text-emerald-600">{quantity || 0}</span> sacs de maïs seront ajoutés à votre stock
          </p>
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
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button
            onClick={handleSubmit(handleValidate)}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-2xl bg-emerald-500 text-white font-semibold shadow-xl shadow-emerald-500/25 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <CheckCircle className="w-6 h-6" />
            Valider la récolte
          </button>
        </motion.div>

      </div>
    </div>
  );
}
