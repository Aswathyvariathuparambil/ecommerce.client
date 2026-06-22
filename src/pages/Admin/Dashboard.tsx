import { useEffect, useState } from "react";
import { getDashboardStats, getAllOrders }
  from "../../services/orderService";

function Dashboard() {
  const [stats, setStats] =
    useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);  
  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try{
      const data =
      await getDashboardStats();
      const ordersData =
      await getAllOrders();
    setStats(data);
     setRecentOrders(
      ordersData
        .sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )
        .slice(0, 5)
    );
  } catch (error) {
    console.error(error);
  }};

  if (!stats)
    return (
      <div className="p-6">
        Loading...
      </div>
    );

return (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black p-8">
    <h1 className="text-5xl font-bold text-white mb-10">
      Admin Dashboard
    </h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {/* Orders */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-gray-300 text-lg">
            Orders
          </h2>

          <span className="text-3xl">📦</span>
        </div>

        <p className="text-5xl font-bold text-white mt-4">
          {stats.totalOrders}
        </p>
      </div>

      {/* Products */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-gray-300 text-lg">
            Products
          </h2>

          <span className="text-3xl">🛍️</span>
        </div>

        <p className="text-5xl font-bold text-white mt-4">
          {stats.totalProducts}
        </p>
      </div>

      {/* Revenue */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-gray-300 text-lg">
            Revenue
          </h2>

          <span className="text-3xl">💰</span>
        </div>

        <p className="text-5xl font-bold text-green-400 mt-4">
          ₹{stats.totalRevenue.toLocaleString()}
        </p>
      </div>

      {/* Users */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-gray-300 text-lg">
            Users
          </h2>

          <span className="text-3xl">👥</span>
        </div>

        <p className="text-5xl font-bold text-white mt-4">
          {stats.totalUsers}
        </p>
      </div>
    
    </div>
<div className="mt-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
  <h2 className="text-2xl font-bold text-white mb-6">
    Recent Orders
  </h2>

  <table className="w-full text-white">
    <thead>
      <tr className="border-b border-white/20">
        <th className="text-left p-3">
          Order ID
        </th>

        <th className="text-left p-3">
          Total
        </th>

        <th className="text-left p-3">
          Status
        </th>

        <th className="text-left p-3">
          Date
        </th>
      </tr>
    </thead>

    <tbody>
      {recentOrders.map((order) => (
        <tr
          key={order.id}
          className="border-b border-white/10 hover:bg-white/5"
        >
          <td className="p-3">
            #{order.id}
          </td>

          <td className="p-3">
            ₹{order.totalAmount}
          </td>

          <td className="p-3">
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                order.status === "Delivered"
                  ? "bg-green-500/20 text-green-300"
                  : order.status === "Shipped"
                  ? "bg-blue-500/20 text-blue-300"
                  : order.status === "Cancelled"
                  ? "bg-red-500/20 text-red-300"
                  : "bg-yellow-500/20 text-yellow-300"
              }`}
            >
              {order.status}
            </span>
          </td>

          <td className="p-3">
            {new Date(
              order.createdAt
            ).toLocaleDateString()}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    
  </div>
);
}
export default Dashboard;