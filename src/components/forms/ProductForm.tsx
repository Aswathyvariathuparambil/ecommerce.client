import { useState, useEffect } from "react";
import type { Product } from "../../types/product";
interface Category {
  id: number;
  name: string;
}


interface Props {
  onSubmit: (data: FormData) => void;
  editProduct?: Product | null;
  categories: Category[]; // 👈 dropdown data
}

function ProductForm({ onSubmit, editProduct, categories }: Props) {
  const [product, setProduct] = useState<Product>({
    name: "",
    description: "",
    price: "",
    stock: 0,
    categoryId: 0,
  });

  const [image, setImage] = useState<File | null>(null);
const [imagePreview, setImagePreview] = useState<string>("");

const handleImageSelect = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];

  if (!file) return;

  setImage(file);
  setImagePreview(URL.createObjectURL(file));
};
  // ---------------------------
  // Fill edit data
  // ---------------------------
  useEffect(() => {
    if (editProduct) {
  setProduct({
    name: editProduct.name,
    description: editProduct.description,
    price: String(editProduct.price), // FIX
    stock: editProduct.stock,
    categoryId: editProduct.categoryId,
  });
}else {
      setProduct({
        name: "",
        description: "",
        price: "",
        stock: 0,
        categoryId: 0,
      });
    }

    setImage(null);
  }, [editProduct]);

  // ---------------------------
  // Handle input
  // ---------------------------
  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement |
    HTMLTextAreaElement |
    HTMLSelectElement
  >
) => {
  const { name, value } = e.target;

  setProduct({
    ...product,
    [name]:
      name === "stock" || name === "categoryId"
        ? Number(value)
        : value,
  });
};

  // ---------------------------
  // Cloudinary upload
  // ---------------------------
  const uploadToCloudinary = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ecommerce_upload");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/ds5ekypz3/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    return data.secure_url;
  };

  // ---------------------------
  // Submit
  // ---------------------------
 const handleSubmit = async (
  e: React.FormEvent
) => {
  e.preventDefault();

  const priceValue = String(product.price);

  if (
    !product.name.trim() ||
    !product.description.trim() ||
    !priceValue.trim() ||
    product.categoryId === 0
  ) {
    alert("Please fill all required fields");
    return;
  }

  const decimalPrice = parseFloat(priceValue);

  if (isNaN(decimalPrice)) {
    alert("Price must be a valid number");
    return;
  }

  let imageUrl = "";

  try {
    if (image) {
      imageUrl = await uploadToCloudinary(image);
    }

    const formData = new FormData();

    formData.append(
      "name",
      product.name.trim()
    );

    formData.append(
      "description",
      product.description.trim()
    );

    formData.append(
      "price",
      decimalPrice.toFixed(2)
    );

    formData.append(
      "stock",
      product.stock.toString()
    );

    formData.append(
      "categoryId",
      product.categoryId.toString()
    );

    formData.append(
      "imageUrl",
      imageUrl
    );

    console.log("Sending FormData:");

    for (const pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    await onSubmit(formData);
  } catch (error) {
    console.error(error);
    alert("Failed to save product");
  }
};
  // ---------------------------
  // Stock display logic
  // ---------------------------
  const stockNumber = Number(product.stock);

  // ---------------------------
  // UI
  // ---------------------------
  return (
   <form
  onSubmit={handleSubmit}
  className="
    bg-white
    rounded-3xl
    shadow-xl
    p-8
    space-y-6
  "
>
  <h2 className="text-2xl font-bold">
    {editProduct ? "Edit Product" : "Add Product"}
  </h2>

  <input
    type="text"
    name="name"
    placeholder="Product Name"
    value={product.name}
    onChange={handleChange}
    className="
      w-full
      px-4
      py-3
      border
      border-gray-300
      rounded-xl
      focus:outline-none
      focus:ring-2
      focus:ring-black
    "
  />

  <textarea
    name="description"
    placeholder="Description"
    value={product.description}
    onChange={handleChange}
    rows={4}
    className="
      w-full
      px-4
      py-3
      border
      border-gray-300
      rounded-xl
      focus:outline-none
      focus:ring-2
      focus:ring-black
    "
  />

  <div className="grid grid-cols-2 gap-4">
    <input
      type="text"
      name="price"
      placeholder="Price"
      value={product.price}
      onChange={handleChange}
      className="
        px-4
        py-3
        border
        border-gray-300
        rounded-xl
        focus:outline-none
        focus:ring-2
        focus:ring-black
      "
    />

    <input
      type="number"
      name="stock"
      placeholder="Stock"
      value={product.stock}
      onChange={handleChange}
      className="
        px-4
        py-3
        border
        border-gray-300
        rounded-xl
        focus:outline-none
        focus:ring-2
        focus:ring-black
      "
    />
  </div>

  <div className="text-sm font-semibold">
    {stockNumber > 0 ? (
      <span className="text-green-600">
        In Stock ({stockNumber})
      </span>
    ) : (
      <span className="text-red-600">
        Out of Stock
      </span>
    )}
  </div>

  <select
    name="categoryId"
    value={product.categoryId}
    onChange={handleChange}
    className="
      w-full
      px-4
      py-3
      border
      border-gray-300
      rounded-xl
      focus:outline-none
      focus:ring-2
      focus:ring-black
    "
  >
    <option value="">Select Category</option>

    {categories.map((cat) => (
      <option key={cat.id} value={cat.id}>
        {cat.name}
      </option>
    ))}
  </select>

  {/* IMAGE UPLOAD */}

  <div className="space-y-4">

    <div className="text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-black flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 4v12m0-12l-4 4m4-4l4 4"
          />
        </svg>
      </div>

      <h3 className="text-xl font-semibold mt-4">
        Upload Image
      </h3>

      <p className="text-gray-500 text-sm">
        Select and upload product image
      </p>
    </div>

    <label
      className="
        border-2
        border-dashed
        border-gray-300
        rounded-2xl
        h-64
        flex
        flex-col
        justify-center
        items-center
        cursor-pointer
        transition-all
        hover:border-black
        hover:bg-gray-50
      "
    >
      <div className="text-5xl mb-3">
        🖼️
      </div>

      <p className="font-medium text-gray-700">
        Choose a file or drag & drop
      </p>

      <p className="text-sm text-gray-400 mt-2">
        PNG, JPG, WEBP
      </p>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageSelect}
        className="hidden"
      />
    </label>

    {imagePreview && (
      <div className="relative">
        <img
          src={imagePreview}
          alt="preview"
          className="
            w-full
            h-56
            object-cover
            rounded-2xl
            border
          "
        />

        <button
          type="button"
          onClick={() => {
            setImage(null);
            setImagePreview("");
          }}
          className="
            absolute
            top-3
            right-3
            bg-black
            text-white
            w-8
            h-8
            rounded-full
          "
        >
          ×
        </button>
      </div>
    )}
  </div>

  <button
    type="submit"
    className="
      w-full
      py-4
      rounded-xl
      bg-black
      text-white
      font-semibold
      border
      border-black
      transition-all
      duration-300
      hover:bg-white
      hover:text-black
    "
  >
    {editProduct
      ? "Update Product"
      : "Save Product"}
  </button>
</form>
  );
}

export default ProductForm;