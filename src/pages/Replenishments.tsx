import { useStore } from '../store/useStore';

export function Replenishments() {
  const { replenishments, approveReplenishment, rejectReplenishment } = useStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Replenishments</h1>

      {replenishments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <p className="text-slate-500">No replenishment requests</p>
          <p className="text-slate-400 text-sm mt-1">Requests are auto-created when stock falls below threshold</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Qty Needed</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {replenishments.map((req) => (
                <tr key={req.id}>
                  <td className="px-6 py-4 font-medium text-slate-900">{req.productName}</td>
                  <td className="px-6 py-4 text-slate-900">{req.quantityNeeded}</td>
                  <td className="px-6 py-4">
                    {req.status === 'Pending' && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {req.status}
                      </span>
                    )}
                    {req.status === 'Approved' && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        {req.status}
                      </span>
                    )}
                    {req.status === 'Rejected' && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {req.status}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(req.requestedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    {req.status === 'Pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveReplenishment(req.id)}
                          className="px-3 py-1 text-sm bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => rejectReplenishment(req.id)}
                          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    )}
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