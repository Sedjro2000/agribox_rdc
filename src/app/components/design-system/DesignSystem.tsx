import { Sprout, Wallet, TrendingUp, AlertCircle, CheckCircle, Clock, Shield } from 'lucide-react';

export function DesignSystem() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-black/5">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <span className="font-medium text-emerald-900">AgriBox Design System</span>
          </div>
          <h1 className="text-4xl font-semibold text-gray-900">Direction Artistique</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Un design premium, Apple-like, mobile-first pour une fintech agricole professionnelle
          </p>
        </div>

        {/* Colors */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Palette de Couleurs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-3">
              <div className="h-24 rounded-3xl bg-emerald-500 shadow-lg shadow-emerald-500/20" />
              <div className="space-y-1">
                <p className="font-medium text-gray-900">Vert Agricole</p>
                <p className="text-sm text-gray-600">#10b981</p>
                <p className="text-xs text-gray-500">Validation, Croissance</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-24 rounded-3xl bg-orange-500 shadow-lg shadow-orange-500/20" />
              <div className="space-y-1">
                <p className="font-medium text-gray-900">Orange Action</p>
                <p className="text-sm text-gray-600">#f97316</p>
                <p className="text-xs text-gray-500">Attente, Important</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-24 rounded-3xl bg-[#1e3a5f] shadow-lg shadow-blue-900/20" />
              <div className="space-y-1">
                <p className="font-medium text-gray-900">Bleu Foncé</p>
                <p className="text-sm text-gray-600">#1e3a5f</p>
                <p className="text-xs text-gray-500">Finance, Confiance</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-24 rounded-3xl bg-white border-2 border-gray-200 shadow-lg" />
              <div className="space-y-1">
                <p className="font-medium text-gray-900">Blanc & Gris</p>
                <p className="text-sm text-gray-600">#ffffff</p>
                <p className="text-xs text-gray-500">Lisibilité, Clarté</p>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Boutons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <button className="px-6 py-3.5 rounded-2xl bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 transition-all">
              Bouton Principal
            </button>
            <button className="px-6 py-3.5 rounded-2xl bg-orange-500 text-white font-medium shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all">
              Action Importante
            </button>
            <button className="px-6 py-3.5 rounded-2xl bg-white/60 backdrop-blur-md text-gray-900 font-medium border border-black/10 hover:bg-white/80 transition-all">
              Bouton Secondaire
            </button>
            <button className="px-6 py-3.5 rounded-2xl bg-[#1e3a5f] text-white font-medium shadow-lg hover:bg-[#152d48] transition-all">
              Finance
            </button>
            <button className="px-6 py-3.5 rounded-2xl bg-transparent text-emerald-600 font-medium border-2 border-emerald-500 hover:bg-emerald-50 transition-all">
              Bouton Outline
            </button>
            <button className="px-6 py-3.5 rounded-2xl text-gray-700 font-medium hover:bg-gray-100 transition-all">
              Bouton Ghost
            </button>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Badges & Statuts</h2>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              Validé
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
              <Clock className="w-4 h-4" />
              En attente
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              <Shield className="w-4 h-4" />
              Sécurisé
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-medium">
              <AlertCircle className="w-4 h-4" />
              Bloqué
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-sm font-medium shadow-lg shadow-emerald-500/20">
              <TrendingUp className="w-4 h-4" />
              Excellent
            </span>
          </div>
        </section>

        {/* Cards */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Cartes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Glassmorphism Card */}
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-emerald-100">
                  <Sprout className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Carte Glassmorphism</p>
                  <p className="text-sm text-gray-600">Translucide avec blur</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                Cartes semi-transparentes avec effet de flou subtil pour un rendu premium et moderne
              </p>
            </div>

            {/* Solid Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-xl shadow-emerald-500/25">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Carte Accent</p>
                  <p className="text-sm text-emerald-100">Avec dégradé</p>
                </div>
              </div>
              <p className="text-sm text-white/90">
                Cartes colorées avec dégradés doux pour mettre en valeur les informations importantes
              </p>
            </div>

            {/* Financial Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Carte Financière</p>
                  <p className="text-sm text-blue-200">Sécurisée</p>
                </div>
              </div>
              <p className="text-sm text-white/90">
                Style premium pour transactions et données financières sensibles
              </p>
            </div>

            {/* Alert Card */}
            <div className="p-6 rounded-3xl bg-orange-50 border-2 border-orange-200 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-orange-100">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-orange-900">Carte Alerte</p>
                  <p className="text-sm text-orange-700">Action requise</p>
                </div>
              </div>
              <p className="text-sm text-orange-800">
                Pour notifier l'utilisateur d'actions en attente ou d'informations importantes
              </p>
            </div>

          </div>
        </section>

        {/* Icons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Icônes Agricoles & Financières</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-emerald-100">
                <Sprout className="w-8 h-8 text-emerald-600" />
              </div>
              <span className="text-xs text-gray-600">Agriculture</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-blue-100">
                <Wallet className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-xs text-gray-600">Portefeuille</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-purple-100">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <span className="text-xs text-gray-600">Croissance</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-orange-100">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <span className="text-xs text-gray-600">En attente</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-emerald-100">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <span className="text-xs text-gray-600">Validé</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-2xl bg-indigo-100">
                <Shield className="w-8 h-8 text-indigo-600" />
              </div>
              <span className="text-xs text-gray-600">Sécurité</span>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Typographie</h2>
          <div className="p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 space-y-4">
            <h1 className="text-4xl font-semibold text-gray-900">Heading 1 - Large Title</h1>
            <h2 className="text-3xl font-semibold text-gray-900">Heading 2 - Title</h2>
            <h3 className="text-2xl font-medium text-gray-900">Heading 3 - Subtitle</h3>
            <h4 className="text-xl font-medium text-gray-900">Heading 4 - Section</h4>
            <p className="text-base text-gray-700">Body - Texte principal lisible et clair pour une excellente expérience de lecture</p>
            <p className="text-sm text-gray-600">Small - Texte secondaire et descriptions</p>
            <p className="text-xs text-gray-500">Extra Small - Labels et metadata</p>
          </div>
        </section>

        {/* Principles */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Principes de Design</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5">
              <h3 className="font-semibold text-gray-900 mb-2">Mobile-First</h3>
              <p className="text-sm text-gray-700">Conçu d'abord pour mobile, optimisé pour une expérience tactile fluide</p>
            </div>
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5">
              <h3 className="font-semibold text-gray-900 mb-2">Glassmorphism</h3>
              <p className="text-sm text-gray-700">Cartes translucides avec blur subtil pour un rendu premium et moderne</p>
            </div>
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5">
              <h3 className="font-semibold text-gray-900 mb-2">Coins Arrondis</h3>
              <p className="text-sm text-gray-700">Rayons généreux (20px) pour une apparence douce et accessible</p>
            </div>
            <div className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5">
              <h3 className="font-semibold text-gray-900 mb-2">Ombres Douces</h3>
              <p className="text-sm text-gray-700">Ombres légères et colorées pour créer de la profondeur sans agressivité</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
