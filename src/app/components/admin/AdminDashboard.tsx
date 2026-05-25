import { Users, Package, Shield, TrendingUp, Wallet, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { motion } from 'motion/react';
import { useAdminStatsQuery, useDemoResourceState } from '@/lib/api/demo-state';

interface AdminDashboardProps {
  onChangeProfile?: () => void;
}

export function AdminDashboard({ onChangeProfile }: AdminDashboardProps) {
  const statusBadgeClasses = {
    emerald: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
  } as const;
  const progressBarClasses = {
    emerald: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
    blue: 'bg-gradient-to-r from-blue-500 to-blue-600',
    orange: 'bg-gradient-to-r from-orange-500 to-orange-600',
  } as const;
  const cardClasses = {
    emerald: 'bg-gradient-to-r from-emerald-50 to-emerald-50 border border-emerald-200',
    blue: 'bg-gradient-to-r from-blue-50 to-blue-50 border border-blue-200',
    orange: 'bg-gradient-to-r from-orange-50 to-orange-50 border border-orange-200',
  } as const;
  const iconClasses = {
    emerald: 'bg-emerald-100 text-emerald-600',
    blue: 'bg-blue-100 text-blue-600',
    orange: 'bg-orange-100 text-orange-600',
  } as const;
  type DashboardColor = keyof typeof statusBadgeClasses;

  const currentState = useDemoResourceState();
  const adminStats = useAdminStatsQuery();
  const stats = [
    {
      label: 'Producteurs actifs',
      value: String(adminStats.activeProducers),
      icon: Users,
      gradient: 'from-emerald-500 to-green-600',
    },
    {
      label: 'Stock déclaré',
      value: String(adminStats.declaredStockBags),
      unit: 'sacs',
      icon: Package,
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      label: 'Commandes',
      value: String(adminStats.ordersCount),
      icon: Shield,
      gradient: 'from-orange-500 to-amber-600',
    },
    {
      label: 'Montant bloqué',
      value: adminStats.escrowLockedAmountFc.toLocaleString('fr-FR'),
      unit: 'FC',
      icon: Clock,
      gradient: 'from-orange-500 to-amber-600',
    },
    {
      label: 'Fonds libérés',
      value: adminStats.escrowReleasedAmountFc.toLocaleString('fr-FR'),
      unit: 'FC',
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-green-600',
    },
    {
      label: 'Demandes de crédit',
      value: String(adminStats.creditRequestsCount),
      icon: Wallet,
      gradient: 'from-blue-500 to-indigo-600',
    },
  ];

  const escrowTransactions = currentState.escrowTransactions
    .map((escrow) => {
      const order = currentState.orders.find((item) => item.id === escrow.orderId);
      const seller = currentState.users.find((user) => user.id === order?.producerId);
      const buyer = currentState.users.find((user) => user.id === order?.buyerId);
      const delivery = currentState.deliveries.find((item) => item.orderId === order?.id);
      const status =
        escrow.status === 'released'
          ? 'Fonds libérés'
          : delivery?.status === 'in_transit'
          ? 'En transit'
          : 'Fonds bloqués';
      const statusColor: DashboardColor =
        escrow.status === 'released'
          ? 'emerald'
          : delivery?.status === 'in_transit'
          ? 'blue'
          : 'orange';

      return {
        id: escrow.id,
        seller: seller?.name ?? 'Producteur',
        buyer: buyer?.name ?? 'Acheteur',
        product: order?.productType === 'maize' ? 'Maïs' : order?.productType ?? 'Produit',
        amount: escrow.amountFc.toLocaleString('fr-FR'),
        status,
        statusColor,
      };
    })
    .sort((left, right) => right.id.localeCompare(left.id));

  const producers = currentState.users
    .filter((user) => user.role === 'producer')
    .map((producer) => {
      const creditScore = currentState.creditScores.find((score) => score.producerId === producer.id);
      const status =
        creditScore?.eligibleForCredit
          ? 'Éligible'
          : creditScore?.level === 'orange'
          ? 'En observation'
          : 'Profil moyen';
      const statusColor: DashboardColor =
        creditScore?.level === 'green'
          ? 'emerald'
          : creditScore?.level === 'orange'
          ? 'blue'
          : 'orange';

      return {
        name: producer.name,
        score: creditScore?.score ?? 0,
        maxScore: creditScore?.maxScore ?? 100,
        status,
        statusColor,
        location: producer.location.split(',')[0] ?? producer.location,
      };
    });

  const stockByProduct = [
    {
      product: 'Maïs',
      volume: adminStats.declaredStockBags,
      color: 'emerald' as DashboardColor,
      percentage: adminStats.declaredStockBags > 0 ? 100 : 0,
    },
  ];

  const ordersByStatus = [
    {
      status: 'Fonds libérés',
      count: currentState.orders.filter((order) => order.status === 'completed').length,
      color: 'emerald' as DashboardColor,
      icon: CheckCircle,
    },
    {
      status: 'En transit',
      count: currentState.orders.filter(
        (order) => order.status === 'in_transit' || order.status === 'delivered',
      ).length,
      color: 'blue' as DashboardColor,
      icon: TrendingUp,
    },
    {
      status: 'Fonds bloqués',
      count: currentState.orders.filter((order) => order.status === 'funds_locked').length,
      color: 'orange' as DashboardColor,
      icon: Clock,
    },
  ];

  const releasedEvolution = [
    {
      month: 'Mai',
      amount: Number((adminStats.escrowReleasedAmountFc / 1_000_000).toFixed(2)),
      percentage: adminStats.escrowReleasedAmountFc > 0 ? 100 : 0,
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      <AdminHeader onChangeProfile={onChangeProfile} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className={`p-5 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg`}
            >
              <div className="flex items-start justify-between mb-3">
                <stat.icon className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <p className="text-3xl font-bold text-white mb-1">
                {stat.value}
                {stat.unit && <span className="text-lg ml-1 text-white/80">{stat.unit}</span>}
              </p>
              <p className="text-xs text-white/90">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Escrow Transactions - 2 columns */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-2 p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-orange-100">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Transactions Escrow</h2>
                <p className="text-sm text-gray-600">Suivi en temps réel</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Vendeur</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Acheteur</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Produit</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-600">Montant</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {escrowTransactions.length > 0 ? escrowTransactions.map((tx, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <span className="text-sm font-mono text-gray-600">{tx.id}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm font-medium text-gray-900">{tx.seller}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm font-medium text-gray-900">{tx.buyer}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-gray-700">{tx.product}</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-sm font-semibold text-gray-900">{tx.amount} FC</span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusBadgeClasses[tx.statusColor]}`}
                        >
                          {tx.status === 'Fonds libérés' && <CheckCircle className="w-3.5 h-3.5" />}
                          {tx.status === 'En transit' && <TrendingUp className="w-3.5 h-3.5" />}
                          {tx.status === 'Fonds bloqués' && <Clock className="w-3.5 h-3.5" />}
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-sm text-gray-500 text-center">
                        Aucune transaction escrow à afficher pour le moment.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Credit Scores - 1 column */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-purple-100">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Scores crédit</h2>
                <p className="text-sm text-gray-600">Producteurs</p>
              </div>
            </div>

            <div className="space-y-4">
              {producers.map((producer, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-gradient-to-r from-gray-50 to-white border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{producer.name}</p>
                      <p className="text-xs text-gray-600">{producer.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        {producer.score}
                        <span className="text-sm font-normal text-gray-600">/{producer.maxScore}</span>
                      </p>
                    </div>
                  </div>

                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full ${progressBarClasses[producer.statusColor]}`}
                      style={{ width: `${(producer.score / producer.maxScore) * 100}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusBadgeClasses[producer.statusColor]}`}
                    >
                      {producer.status === 'Éligible' || producer.status === 'Excellent' ? (
                        <CheckCircle className="w-3.5 h-3.5" />
                      ) : producer.status === 'En observation' ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      {producer.status}
                    </span>
                    <span className="text-xs text-gray-600">
                      {((producer.score / producer.maxScore) * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Stock by Product */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl"
          >
            <h3 className="font-semibold text-gray-900 mb-5">Volume de stock par produit</h3>
            <div className="space-y-4">
              {stockByProduct.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.product}</span>
                    <span className="text-sm font-semibold text-gray-900">{item.volume} sacs</span>
                  </div>
                  <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${progressBarClasses[item.color]}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Transactions by Status */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/60 backdrop-blur-md border border-black/5 shadow-xl"
          >
            <h3 className="font-semibold text-gray-900 mb-5">Transactions par statut</h3>
            <div className="space-y-4">
              {ordersByStatus.map((item, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-2xl ${cardClasses[item.color]}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${iconClasses[item.color]}`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{item.status}</span>
                    </div>
                    <span className="text-2xl font-bold text-gray-900">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Funds Evolution */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-[#1e3a5f] to-[#152d48] shadow-xl"
          >
            <h3 className="font-semibold text-white mb-5">Évolution des fonds libérés</h3>
            <div className="space-y-4">
              {releasedEvolution.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-200">{item.month}</span>
                    <span className="text-sm font-semibold text-white">{item.amount}M FC</span>
                  </div>
                  <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-medium text-white">Croissance</span>
              </div>
              <p className="text-2xl font-bold text-white">{adminStats.averageCreditScore}/100</p>
              <p className="text-xs text-blue-200">Score crédit moyen plateforme</p>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
