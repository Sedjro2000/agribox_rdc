import { Sprout, Leaf, TrendingUp, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onStart?: () => void;
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 flex items-center justify-center p-6 relative overflow-hidden">

      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-400/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-green-400/10 rounded-full blur-2xl" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center space-y-8 relative z-10 max-w-md w-full"
      >
        {/* Logo */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white/30 rounded-[2.5rem] blur-3xl" />
            <div className="relative p-10 rounded-[2.5rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <Sprout className="w-24 h-24 text-white" strokeWidth={1.5} />
            </div>
          </div>
        </motion.div>

        {/* Brand */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-6xl font-semibold text-white tracking-tight">AgriBox</h1>
          <div className="flex items-center justify-center gap-3 text-white/90">
            <div className="flex items-center gap-1.5">
              <Leaf className="w-5 h-5" />
              <span className="font-medium">Produire</span>
            </div>
            <span className="text-white/50">•</span>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Vendre</span>
            </div>
            <span className="text-white/50">•</span>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-5 h-5" />
              <span className="font-medium">Financer</span>
            </div>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="pt-2"
        >
          <p className="text-lg text-white/90 max-w-sm mx-auto leading-relaxed">
            La première plateforme fintech agricole de la RDC
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="pt-4 space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-sm text-white/80">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span>Marketplace sécurisée</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-white/80">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span>Paiements Escrow garantis</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-white/80">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span>Accès au crédit agricole</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="pt-8"
        >
          <button
            onClick={onStart}
            className="px-10 py-4 rounded-2xl bg-white text-emerald-600 font-semibold shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all text-lg"
          >
            Commencer la démo
          </button>
        </motion.div>

        {/* Demo Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="pt-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-sm text-white/90 font-medium">Mode Démo</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
