import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalUsers: number;
  totalOrders: number;
}

function AdminDashboard() {

  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalCategories: 0,
    totalUsers: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    // Replace with API call later
    setStats({
      totalProducts: 125,
      totalCategories: 12,
      totalUsers: 450,
      totalOrders: 890,
    });
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500">
             
            Products
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500">
            Categories
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalCategories}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500">
            Users
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500">
            Orders
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalOrders}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700" onClick={() => navigate("/admin/products")}>
            Add Product
          </button>

          <button className="bg-green-600 text-white px-5 py-3 rounded hover:bg-green-700" onClick={() => navigate("/admin/categories")}>
            Add Category
          </button>

          <button className="bg-purple-600 text-white px-5 py-3 rounded hover:bg-purple-700" onClick={() => navigate("/admin/orders")}>
            View Orders
          </button>

          <button className="bg-orange-600 text-white px-5 py-3 rounded hover:bg-orange-700" onClick={() => navigate("/admin/users")}>
            Manage Users
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-10 bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">
            Recent Orders
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">
                Order ID
              </th>

              <th className="p-3 text-left">
                Customer
              </th>

              <th className="p-3 text-left">
                Amount
              </th>

              <th className="p-3 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-3">#1001</td>
              <td className="p-3">John</td>
              <td className="p-3">₹2,500</td>
              <td className="p-3 text-green-600">
                Delivered
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-3">#1002</td>
              <td className="p-3">Alice</td>
              <td className="p-3">₹1,200</td>
              <td className="p-3 text-yellow-600">
                Pending
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-3">#1003</td>
              <td className="p-3">David</td>
              <td className="p-3">₹3,000</td>
              <td className="p-3 text-blue-600">
                Shipped
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;