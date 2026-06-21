import { useEffect, useState } from "react";

import CategoryForm from "../../components/forms/CategoryForm";
import CategoryTable from "../../components/tables/CategoryTable";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

import type { Category } from "../../types/category";

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const categoriesPerPage = 5;

  const loadCategories = async () => {
    try {
      const data = await getCategories();

      console.log("Categories:", data);

      setCategories(data);
    } catch (error) {
      console.error(
        "Failed to load categories",
        error
      );
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleSubmit = async (
    category: {
      name: string;
      imageUrl: string;
    }
  ) => {
    try {
      if (selectedCategory?.id) {
        await updateCategory(
          selectedCategory.id,
          category
        );

        setSelectedCategory(null);
      } else {
        await createCategory(category);
      }

      await loadCategories(); // refresh table
    } catch (error) {
      console.error(
        "Failed to save category",
        error
      );
    }
  };

  const handleDelete = async (
    id: number
  ) => {
    if (
      !window.confirm(
        "Delete this category?"
      )
    )
      return;

    try {
      await deleteCategory(id);

      await loadCategories(); // refresh table
    } catch (error) {
      console.error(
        "Failed to delete category",
        error
      );
    }
  };

  const filteredCategories =
    categories.filter((cat) =>
      cat.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  const indexOfLastCategory =
    currentPage * categoriesPerPage;

  const indexOfFirstCategory =
    indexOfLastCategory -
    categoriesPerPage;

  const currentCategories =
    filteredCategories.slice(
      indexOfFirstCategory,
      indexOfLastCategory
    );

  const totalPages = Math.ceil(
    filteredCategories.length /
      categoriesPerPage
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Category Management
      </h1>

      <CategoryForm
        onSubmit={handleSubmit}
        editCategory={selectedCategory}
      />

      <div className="mt-6">
        <input
          type="text"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="border p-2 rounded w-full mb-4"
        />

        <CategoryTable
          categories={currentCategories}
          onDelete={handleDelete}
          onEdit={
            setSelectedCategory
          }
        />

        {totalPages > 1 && (
          <div className="flex gap-2 mt-4 justify-center">
            {Array.from(
              {
                length: totalPages,
              },
              (_, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setCurrentPage(
                      index + 1
                    )
                  }
                  className={`px-4 py-2 rounded border ${
                    currentPage ===
                    index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {index + 1}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;