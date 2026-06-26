const orders = [
  {
    id: "#ORD-00563",
    center: "VetCare Douala Akwa",
    customer: "Jean Dupont",
    amount: "85,000 FCFA",
    status: "Completed",
    statusColor: "text-emerald-600 bg-emerald-50",
    date: "May 26, 2025",
  },
  {
    id: "#ORD-00562",
    center: "VetCare Bonanjo",
    customer: "Marie Claire",
    amount: "45,000 FCFA",
    status: "Processing",
    statusColor: "text-blue-600 bg-blue-50",
    date: "May 26, 2025",
  },
  {
    id: "#ORD-00561",
    center: "VetCare Yaoundé",
    customer: "Paul Mensah",
    amount: "120,000 FCFA",
    status: "Pending",
    statusColor: "text-amber-600 bg-amber-50",
    date: "May 26, 2025",
  },
  {
    id: "#ORD-00560",
    center: "VetCare Bonabert",
    customer: "Sophie Martin",
    amount: "60,000 FCFA",
    status: "Completed",
    statusColor: "text-emerald-600 bg-emerald-50",
    date: "May 25, 2025",
  },
  {
    id: "#ORD-00559",
    center: "VetCare Douala Akwa",
    customer: "Ahmed Yusuf",
    amount: "95,000 FCFA",
    status: "Processing",
    statusColor: "text-blue-600 bg-blue-50",
    date: "May 25, 2025",
  },
];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Recent Orders</h3>
        <a href="#" className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1">View all</a>
      </div>
      <div className="overflow-auto flex-1">
        <table className="w-full min-w-[560px]">
          <thead className="bg-slate-50 border-b border-slate-100 sticky top-0">
            <tr>
              {["ID", "Center", "Customer", "Amount", "Status", "Date"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{order.id}</td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{order.center}</td>
                <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">{order.customer}</td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{order.amount}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${order.statusColor}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
