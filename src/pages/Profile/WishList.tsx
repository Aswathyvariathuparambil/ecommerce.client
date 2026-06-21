import { useState } from "react";
import type { Product } from "../../types/product";

function Wishlist() {
  const [items, setItems] = useState<Product[]>([
    {
      id: 1,
      name: "Sample Product",
      description: "",
      price: 999,
      stock: 10,
      imageUrl: "",
      categoryId: 1,
      createdDate: "",
    },
  ]);

  const remove = (id: number) => {
    setItems((prev) =>
      prev.filter((i) => i.id !== id)
    );
  };

  return (
    <div className="mx-auto max-w-4xl p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">
        Wishlist
      </h1>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded border p-4"
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button
              onClick={() => remove(item.id)}
              className="mt-2 text-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;