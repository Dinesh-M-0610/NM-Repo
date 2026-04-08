import { useStore } from '../store/useStore';

export function Orders() {
  const { orders } = useStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2 2 2 0 012-2m0 0h4a2 2 0 012 2v0a2 2 0 01-2 2h-4a2 2 0 01-2-2z" />
          </svg>
          <p className="text-slate-500">No orders yet</p>
          <p className="text-slate-400 text-sm mt-1">Create an order from the Products page</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 text-sm text-slate-600 font-mono">#{order.id.slice(-6)}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{order.productName}</td>
                  <td className="px-6 py-4 text-slate-900">{order.quantity}</td>
                  <td className="px-6 py-4">
                    {order.status === 'Completed' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        {order.status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {order.status}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}