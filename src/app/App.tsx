import { useState } from 'react';
import { SplashScreen } from './components/splash/SplashScreen';
import { ProfileSelector } from './components/profile/ProfileSelector';
import { ProducerDashboardMain } from './components/producer/ProducerDashboardMain';
import { MyField } from './components/producer/MyField';
import { DeclareHarvest } from './components/producer/DeclareHarvest';
import { HarvestSuccess } from './components/producer/HarvestSuccess';
import { MyStock } from './components/producer/MyStock';
import { CreateOffer } from './components/producer/CreateOffer';
import { OfferPublished } from './components/producer/OfferPublished';
import { MySales } from './components/producer/MySales';
import { Marketplace } from './components/buyer/Marketplace';
import { MyOrders } from './components/buyer/MyOrders';
import { OfferDetail } from './components/buyer/OfferDetail';
import { Payment } from './components/buyer/Payment';
import { FundsLocked } from './components/buyer/FundsLocked';
import { InTransit } from './components/buyer/InTransit';
import { FundsReleased } from './components/buyer/FundsReleased';
import { WalletOverview } from './components/wallet/WalletOverview';
import { CreditScoreDetail } from './components/wallet/CreditScoreDetail';
import { CreditRequest } from './components/wallet/CreditRequest';
import { CreditApproved } from './components/wallet/CreditApproved';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { DEMO_IDS } from '@/lib/seed/demo-data';
import { useDemoShell } from '@/lib/api/demo-state';

type Screen =
  | 'splash'
  | 'profiles'
  | 'dashboard'
  | 'field'
  | 'declare-harvest'
  | 'harvest-success'
  | 'stock'
  | 'create-offer'
  | 'offer-published'
  | 'sales'
  | 'marketplace'
  | 'buyer-orders'
  | 'offer-detail'
  | 'payment'
  | 'funds-locked'
  | 'in-transit'
  | 'funds-released'
  | 'wallet'
  | 'credit-score-detail'
  | 'credit-request'
  | 'credit-approved'
  | 'admin';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [showNav, setShowNav] = useState(true);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const { activeUser, setActiveUser, resetDemo } = useDemoShell();

  const demoFlowScreens: Array<{ id: Screen; label: string }> = [
    { id: 'profiles', label: 'Profils' },
    { id: 'dashboard', label: 'Jean' },
    { id: 'declare-harvest', label: 'Récolte' },
    { id: 'create-offer', label: 'Offre' },
    { id: 'sales', label: 'Ventes' },
    { id: 'marketplace', label: 'Marie' },
    { id: 'payment', label: 'Paiement' },
    { id: 'funds-locked', label: 'Escrow' },
    { id: 'in-transit', label: 'Livraison' },
    { id: 'wallet', label: 'Crédit' },
    { id: 'admin', label: 'Admin' },
  ];

  const syncProfileForScreen = (screen: Screen) => {
    const producerScreens: Screen[] = [
      'dashboard',
      'field',
      'declare-harvest',
      'harvest-success',
      'stock',
      'create-offer',
      'offer-published',
      'sales',
      'wallet',
      'credit-score-detail',
      'credit-request',
      'credit-approved',
    ];
    const buyerScreens: Screen[] = [
      'marketplace',
      'buyer-orders',
      'offer-detail',
      'payment',
      'funds-locked',
      'in-transit',
      'funds-released',
    ];

    if (producerScreens.includes(screen)) {
      setActiveUser(DEMO_IDS.producerJean);
      return;
    }

    if (buyerScreens.includes(screen)) {
      setActiveUser(DEMO_IDS.buyerMarie);
      return;
    }

    if (screen === 'admin') {
      setActiveUser(DEMO_IDS.adminInvestor);
    }
  };

  const handleStartDemo = () => {
    setCurrentScreen('profiles');
  };

  const handleSelectProfile = (profileId: string) => {
    if (profileId === 'producer') {
      handleNavigate('dashboard');
      return;
    }

    if (profileId === 'buyer') {
      handleNavigate('marketplace');
      return;
    }

    if (profileId === 'admin') {
      handleNavigate('admin');
    }
  };

  const handleChangeProfile = () => {
    setSelectedOfferId(null);
    setSelectedOrderId(null);
    setCurrentScreen('profiles');
  };

  const handleNavigate = (screen: string) => {
    const nextScreen = screen as Screen;
    syncProfileForScreen(nextScreen);
    setCurrentScreen(nextScreen);
  };

  const handleResetDemo = () => {
    resetDemo();
    setSelectedOfferId(null);
    setSelectedOrderId(null);
    setCurrentScreen('profiles');
  };

  const screens = {
    splash: <SplashScreen onStart={handleStartDemo} />,
    profiles: <ProfileSelector onSelectProfile={handleSelectProfile} />,
    dashboard: <ProducerDashboardMain onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    field: <MyField onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'declare-harvest': <DeclareHarvest onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'harvest-success': <HarvestSuccess onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    stock: <MyStock onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'create-offer': <CreateOffer onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'offer-published': <OfferPublished onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    sales: <MySales onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    marketplace: (
      <Marketplace
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        onSelectOffer={setSelectedOfferId}
        onSelectOrder={setSelectedOrderId}
      />
    ),
    'buyer-orders': (
      <MyOrders
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        onSelectOrder={setSelectedOrderId}
      />
    ),
    'offer-detail': (
      <OfferDetail
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        selectedOfferId={selectedOfferId}
        onSelectOrder={setSelectedOrderId}
      />
    ),
    payment: (
      <Payment
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        selectedOrderId={selectedOrderId}
      />
    ),
    'funds-locked': (
      <FundsLocked
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        selectedOrderId={selectedOrderId}
      />
    ),
    'in-transit': (
      <InTransit
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        selectedOrderId={selectedOrderId}
      />
    ),
    'funds-released': (
      <FundsReleased
        onNavigate={handleNavigate}
        onChangeProfile={handleChangeProfile}
        selectedOrderId={selectedOrderId}
      />
    ),
    wallet: <WalletOverview onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'credit-score-detail': <CreditScoreDetail onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'credit-request': <CreditRequest onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    'credit-approved': <CreditApproved onNavigate={handleNavigate} onChangeProfile={handleChangeProfile} />,
    admin: <AdminDashboard onChangeProfile={handleChangeProfile} />,
  };

  return (
    <div className="relative min-h-screen">
      {/* Navigation - For demo purposes */}
      {showNav && (
        <div className="fixed inset-x-4 bottom-4 z-50 md:inset-x-auto md:bottom-6 md:left-1/2 md:w-auto md:-translate-x-1/2">
          <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-black/10 shadow-2xl">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-black/5">
              <div>
                <p className="text-xs font-medium text-gray-500">Scénario de démo</p>
                <p className="text-sm font-semibold text-gray-900">
                  Profil actif : {activeUser?.name ?? 'Aucun profil'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-100 transition-all"
                  title="Réinitialiser la démo"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset démo
                </button>
                <button
                  onClick={() => setShowNav(false)}
                  className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
                  title="Masquer navigation"
                >
                  <EyeOff className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto px-3 py-3">
              {demoFlowScreens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => handleNavigate(screen.id)}
                  className={`shrink-0 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    currentScreen === screen.id
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {screen.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toggle button when nav is hidden */}
      {!showNav && (
        <button
          onClick={() => setShowNav(true)}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 transition-all"
          title="Afficher navigation"
        >
          <Eye className="w-5 h-5" />
        </button>
      )}

      {/* Current Screen */}
      {screens[currentScreen]}
    </div>
  );
}
