import type { Product } from "../../types/product";

interface Props {
  products: Product[];
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
}

function ProductTable({
  products,
  onDelete,
  onEdit,
}: Props) {
  return (
    <table className="w-full border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 border">
            Name
          </th>

          <th className="p-3 border">
            Price
          </th>

          <th className="p-3 border">
            Stock
          </th>

          <th className="p-3 border">
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {products.map((p) => (
          <tr
            key={p.id}
            className="text-center"
          >
            <td className="p-3 border">
              {p.name}
            </td>

            <td className="p-3 border">
              ₹{p.price}
            </td>

            <td className="p-3 border">
              {p.stock}
            </td>

            <td className="p-3 border">
              <div className="flex justify-center gap-2">
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  onClick={() =>
                    onEdit(p)
                  }
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() =>
                    onDelete(
                      p.id!
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}

        {products.length === 0 && (
          <tr>
            <td
              colSpan={4}
              className="text-center p-4"
            >
              No products found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default ProductTable;