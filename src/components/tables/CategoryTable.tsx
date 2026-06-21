import type { Category } from "../../types/category";

interface Props {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: number) => void;
}

function CategoryTable({
  categories,
  onEdit,
  onDelete,
}: Props) 

{
  console.log("Categories:", categories);
  return (
    <table className="w-full border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 border text-left">Category Name</th>
          <th className="p-3 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((category) => (
          <tr key={category.id} className="hover:bg-gray-50">
            <td className="p-3 border">{category.name}</td>

            <td className="p-3 border">
              <div className="flex justify-center gap-2">
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition-colors"
                  onClick={() => onEdit(category)}
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                  onClick={() =>
                    onDelete(category.id)
                  }
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}

        {categories.length === 0 && (
          <tr>
            <td
              colSpan={2}
              className="text-center p-4 text-gray-500 italic"
            >
              No categories found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default CategoryTable;