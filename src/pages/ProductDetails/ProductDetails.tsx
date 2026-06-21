import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/productService";
import type { Product } from "../../types/product";

function ProductDetails() {
  const { productId } = useParams();

  const [product, setProduct] =
    useState<Product | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        if (!productId) return;

        const data = await getProductById(
          Number(productId)
        );

        setProduct(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadProduct();
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full rounded-3xl"
          />

          <div>
            <h1 className="text-5xl font-black">
              {product.name}
            </h1>

            <p className="mt-6 text-zinc-400">
              {product.description}
            </p>

            <h2 className="mt-8 text-4xl font-bold">
              ₹{product.price}
            </h2>

            <p className="mt-4">
              Stock: {product.stock}
            </p>

            <button className="mt-8 rounded-2xl bg-white text-black px-8 py-4 font-semibold">
              Add To Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;