import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../services/categoryService";
import type { Category } from "../../types/category";

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Categories
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> 
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/categories/${category.id}`}
          >
            <div className="border rounded-lg p-4 hover:shadow-lg">
              <img
                src={category.imageUrl}
                alt={category.name}
                className="w-full h-40 object-cover rounded"
              />

              <h2 className="mt-3 text-lg font-semibold">
                {category.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;