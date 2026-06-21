import { Link, useNavigate } from "react-router-dom";
import type { Product } from "../../types/product";

import { useAuth } from "../../context/AuthContext";
import { addToCart } from "../../services/cartService";

interface Props {
  product: Product;
}

function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      await addToCart(
        1, // replace later with actual userId
        product.id,
        1
      );

      navigate("/cart");
    } catch (error) {
      console.error(
        "Failed to add item to cart",
        error
      );
    }
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="block"
    >
      <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10">
        
        <div className="overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <h3 className="truncate text-lg font-semibold text-white">
            {product.name}
          </h3>

          <p className="mt-2 h-10 overflow-hidden text-sm text-zinc-400">
            {product.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-2xl font-bold text-white">
              ₹{product.price.toLocaleString()}
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {product.stock} left
            </span>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Add to Cart
            </button>

            <button
              type="button"
              className="flex-1 rounded-xl border border-white/10 bg-white/10 py-3 text-sm font-medium text-white transition hover:bg-white/20"
            >
              View Product
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;