import { useStore } from '../store/useStore';

export function Dashboard() {
  const { products, orders, replenishments } = useStore();

  const totalProducts = products.length;
  const lowStockItems = products.filter(p => p.stock < p.threshold).length;
  const totalOrders = orders.length;
  const pendingRequests = replenishments.filter(r => r.status === 'Pending').length;

  const stats = [
    { label: 'Total Products', value: totalProducts, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Low Stock Items', value: lowStockItems, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Total Orders', value: totalOrders, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Pending Requests', value: pendingRequests, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center mb-4`}>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
            <span className="text-slate-600 font-medium">{stat.label}</span>
          </div>
        ))}
      </div>

      {lowStockItems > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-700">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="font-semibold">{lowStockItems} product(s) need attention</span>
          </div>
          <p className="text-red-600 mt-1">Check the Products page to view low stock items.</p>
        </div>
      )}
    </div>
  );
}