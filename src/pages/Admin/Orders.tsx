import { useEffect, useState } from "react";
import {
  getAllOrders,
  updateOrderStatus,
} from "../../services/orderService";

function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusChange = async (
    id: number,
    status: string
  ) => {
    try {
      await updateOrderStatus(id, status);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === id
            ? { ...order, status }
            : order
        )
      );
    } catch (error) {
      console.error(error);
      alert("Failed to update order status");
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">
          Orders Management
        </h1>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
          <table className="w-full text-white">
            <thead>
              <tr className="bg-white/10 border-b border-white/20">
                <th className="p-4 text-left">
                  Order ID
                </th>

                <th className="p-4 text-left">
                  Total Amount
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Created Date
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-white/10 hover:bg-white/5 transition-all duration-300"
                >
                  <td className="p-4 font-semibold">
                    #{order.id}
                  </td>

                  <td className="p-4 font-medium">
                    ₹{order.totalAmount}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === "Delivered"
                            ? "bg-green-500/20 text-green-300"
                            : order.status === "Shipped"
                            ? "bg-blue-500/20 text-blue-300"
                            : order.status === "Cancelled"
                            ? "bg-red-500/20 text-red-300"
                            : order.status === "Processing"
                            ? "bg-purple-500/20 text-purple-300"
                            : "bg-yellow-500/20 text-yellow-300"
                        }`}
                      >
                        {order.status}
                      </span>

                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value
                          )
                        }
                        className="bg-white/20 border border-white/20 rounded-xl px-3 py-2 text-white outline-none"
                      >
                        <option
                          value="Pending"
                          className="text-black"
                        >
                          Pending
                        </option>

                        <option
                          value="Processing"
                          className="text-black"
                        >
                          Processing
                        </option>

                        <option
                          value="Shipped"
                          className="text-black"
                        >
                          Shipped
                        </option>

                        <option
                          value="Delivered"
                          className="text-black"
                        >
                          Delivered
                        </option>

                        <option
                          value="Cancelled"
                          className="text-black"
                        >
                          Cancelled
                        </option>
                      </select>
                    </div>
                  </td>

                  <td className="p-4">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {orders.length === 0 && (
            <div className="text-center text-white py-12">
              No Orders Found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;