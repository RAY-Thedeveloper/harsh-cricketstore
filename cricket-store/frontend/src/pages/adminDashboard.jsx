import { useEffect, useState } from "react";
import { api } from "../services/api.js";

function Stat({ label, count, revenue }) {
  return (
    <div className="p-4 bg-white border rounded">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-2xl font-bold mt-1">{count} orders</div>
      <div className="font-semibold mt-1">₹{revenue}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/admin/stats");
        setStats(data);
      } catch (e) {
        console.error(e);
      }
      try {
        const { data } = await api.get("/orders?limit=10"); // optional: recent orders endpoint
        setOrders(data);
      } catch {}
    })();
  }, []);

  if (!stats) return <div>Loading admin stats…</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Today" count={stats.today.count} revenue={stats.today.revenue} />
        <Stat label="Yesterday" count={stats.yesterday.count} revenue={stats.yesterday.revenue} />
        <Stat label="This Month" count={stats.month.count} revenue={stats.month.revenue} />
      </div>

      <div className="bg-white border rounded p-4">
        <h2 className="font-semibold mb-3">Recent Orders</h2>
        <div className="divide-y">
          {orders.map((o) => (
            <div key={o._id} className="py-2 flex justify-between">
              <div>
                <div className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</div>
                <div className="font-medium">{o.products?.map(p => `${p.name}×${p.quantity}`).join(", ")}</div>
              </div>
              <div className="font-bold">₹{o.totalAmount}</div>
            </div>
          ))}
          {!orders.length && <div className="text-sm text-gray-600">No recent orders</div>}
        </div>
      </div>
    </div>
  );
}
