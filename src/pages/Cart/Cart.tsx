import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";

import {
  getCart,
  updateQuantity,
  removeItem,
} from "../../services/cartService";

import type { CartItem as CartItemType } from "../../types/cart";
import { createOrder } from "../../services/orderService";
function Cart() {
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userId = 1;

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);

      const data = await getCart(userId);

      setCart(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const handleIncrease = async (
    item: CartItemType
  ) => {
    try {
      await updateQuantity(
        item.id,
        item.quantity + 1
      );

      await loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecrease = async (
    item: CartItemType
  ) => {
    if (item.quantity <= 1) return;

    try {
      await updateQuantity(
        item.id,
        item.quantity - 1
      );

      await loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (
    cartItemId: number
  ) => {
    try {
      await removeItem(cartItemId);

      setCart((prev) =>
        prev.filter(
          (item) => item.id !== cartItemId
        )
      );
    } catch (err) {
      console.error(err);
    }
  };
    const handleCheckout = async () => {
        try {
            const orderData = {
                userId: userId,
                items: cart.map((item) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                })),
            };

              await createOrder(orderData);

              alert("Order placed successfully!");

              navigate("/orders");
        } catch (error) {
            console.error(error);
            alert("Failed to place order");
        }
    };
  const total = cart.reduce(
    (sum, item) => sum + item.total,
    0
  );

  if (loading) {
    return (
      <div className="p-6 text-center">
        Loading Cart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-500 text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-10 border rounded-lg">
          Your cart is empty
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={() =>
                  handleIncrease(item)
                }
                onDecrease={() =>
                  handleDecrease(item)
                }
                onRemove={() =>
                  handleRemove(item.id)
                }
              />
            ))}
          </div>

                      <div className="mt-6">
                          <CartSummary total={total} />

                          <div className="mt-4 flex justify-end">
                              <button
                                  onClick={handleCheckout}
                                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
                              >
                                  Place Order
                              </button>
                          </div>
                      </div>
        </>
      )}
    </div>
  );
}

export default Cart;