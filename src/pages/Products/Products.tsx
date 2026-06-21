import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import ProductGrid from "../../components/ProductCard/ProductGrid";
import type { Product } from "../../types/product";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <h1 className="mb-10 text-5xl font-black">
          All Products
        </h1>

        <ProductGrid products={products} />

      </div>
    </div>
  );
}

export default Products;