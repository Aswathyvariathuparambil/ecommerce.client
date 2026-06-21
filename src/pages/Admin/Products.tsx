import { useEffect, useState } from "react";

import ProductForm from "../../components/forms/ProductForm";
import ProductTable from "../../components/tables/ProductTable";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";

import type { Product } from "../../types/product";
import { getCategories } from "../../services/categoryService";

interface Category {
  id: number;
  name: string;
}

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 5;

  // ---------------------------
  // Load products
  // ---------------------------
  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  // ---------------------------
  // Load categories (NEW)
  // ---------------------------
  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories", error);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // ---------------------------
  // Submit (create/update)
  // ---------------------------
  const handleSubmit = async (formData: FormData) => {
    try {
      if (selectedProduct?.id) {
        await updateProduct(selectedProduct.id, formData);
        setSelectedProduct(null);
      } else {
        await createProduct(formData);
      }

      await loadProducts();
    } catch (error) {
      console.error("Failed to save product", error);
    }
  };

  // ---------------------------
  // Delete
  // ---------------------------
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      console.error("Failed to delete product", error);
    }
  };

  // ---------------------------
  // Search filter
  // ---------------------------
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ---------------------------
  // Pagination
  // ---------------------------
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // ---------------------------
  // UI
  // ---------------------------
return (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 p-8">

    <div className="mb-10">
      <h1 className="text-4xl font-bold text-white">
        Product Management
      </h1>

      <p className="text-slate-300 mt-2">
        Create, update and manage your products
      </p>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

      {/* FORM PANEL */}
      <div
        className="
          xl:col-span-1
          backdrop-blur-xl
          bg-white/10
          border border-white/20
          rounded-3xl
          shadow-2xl
          p-6
        "
      >
        <ProductForm
          onSubmit={handleSubmit}
          editProduct={selectedProduct}
          categories={categories}
        />
      </div>

      {/* TABLE PANEL */}
      <div
        className="
          xl:col-span-2
          backdrop-blur-xl
          bg-white/10
          border border-white/20
          rounded-3xl
          shadow-2xl
          p-6
        "
      >
        {/* SEARCH */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="
              w-full
              px-5
              py-4
              rounded-2xl
              bg-white/10
              border
              border-white/20
              text-white
              placeholder:text-slate-300
              backdrop-blur-md
              focus:outline-none
              focus:border-white
            "
          />
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <ProductTable
            products={currentProducts}
            onDelete={handleDelete}
            onEdit={setSelectedProduct}
          />
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            {Array.from(
              { length: totalPages },
              (_, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                  className={
                    currentPage === index + 1
                      ? `
                        w-11
                        h-11
                        rounded-xl
                        bg-white
                        text-black
                        font-semibold
                      `
                      : `
                        w-11
                        h-11
                        rounded-xl
                        bg-white/10
                        border
                        border-white/20
                        text-white
                        hover:bg-white/20
                      `
                  }
                >
                  {index + 1}
                </button>
              )
            )}
          </div>
        )}
      </div>

    </div>
  </div>
);
}

export default Products;