import { useState, useEffect } from "react";
import type { Category } from "../../types/category";

interface CategoryFormProps {
  onSubmit: (category: {
    name: string;
    imageUrl: string;
  }) => void;

  editCategory: Category | null;
}

function CategoryForm({
  onSubmit,
  editCategory,
}: CategoryFormProps) {
  const [name, setName] = useState("");

  const [image, setImage] =
    useState<File | null>(null);

  const [existingImageUrl,
    setExistingImageUrl] =
    useState("");

  const [imagePreview,
    setImagePreview] =
    useState("");

  // ---------------------------
  // Fill Edit Data
  // ---------------------------
  useEffect(() => {
    if (editCategory) {
      setName(editCategory.name);

      setExistingImageUrl(
        editCategory.imageUrl || ""
      );

      setImagePreview(
        editCategory.imageUrl || ""
      );
    } else {
      setName("");
      setExistingImageUrl("");
      setImagePreview("");
    }

    setImage(null);
  }, [editCategory]);

  // ---------------------------
  // Image Selection
  // ---------------------------
  const handleImageSelect = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);

    setImagePreview(
      URL.createObjectURL(file)
    );
  };

  // ---------------------------
  // Cloudinary Upload
  // ---------------------------
  const uploadToCloudinary = async (
    file: File
  ) => {
    const formData = new FormData();

    formData.append("file", file);

    formData.append(
      "upload_preset",
      "ecommerce_upload"
    );

    const response = await fetch(
      "https://api.cloudinary.com/v1_1/ds5ekypz3/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data =
      await response.json();

    return data.secure_url;
  };

  // ---------------------------
  // Submit
  // ---------------------------
  const handleFormSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Category name is required");
      return;
    }

    if (
      editCategory &&
      name.trim() === editCategory.name &&
      !image
    ) {
      alert("No changes detected");
      return;
    }

    try {
      let imageUrl = existingImageUrl;

      if (image) {
        imageUrl =
          await uploadToCloudinary(
            image
          );
      }

      onSubmit({
        name: name.trim(),
        imageUrl,
      });

      if (!editCategory) {
        setName("");
        setImage(null);
        setImagePreview("");
        setExistingImageUrl("");
      }
    } catch (error) {
      console.error(error);

      alert(
        "Failed to save category"
      );
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="
        bg-white
        rounded-3xl
        shadow-xl
        p-8
        space-y-6
      "
    >
      <h2 className="text-2xl font-bold">
        {editCategory
          ? "Edit Category"
          : "Create Category"}
      </h2>

      {/* Category Name */}

      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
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

      {/* Upload Header */}

      <div className="text-center">
        <div
          className="
            w-16
            h-16
            mx-auto
            rounded-full
            bg-black
            flex
            items-center
            justify-center
          "
        >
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
          Upload Category Image
        </h3>

        <p className="text-gray-500 text-sm">
          Select an image for your
          category
        </p>
      </div>

      {/* Upload Area */}

      <label
        className="
          border-2
          border-dashed
          border-gray-300
          rounded-2xl
          h-60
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
          📁
        </div>

        <p className="font-medium text-gray-700">
          Choose a file or drag &
          drop
        </p>

        <p className="text-sm text-gray-400 mt-2">
          PNG, JPG, WEBP
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={
            handleImageSelect
          }
          className="hidden"
        />
      </label>

      {/* Preview */}

      {imagePreview && (
        <div className="relative">
          <img
            src={imagePreview}
            alt="Category Preview"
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

              if (
                editCategory?.imageUrl
              ) {
                setImagePreview(
                  editCategory.imageUrl
                );
              } else {
                setImagePreview("");
              }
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

      {/* Submit */}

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
        {editCategory
          ? "Update Category"
          : "Save Category"}
      </button>
    </form>
  );
}

export default CategoryForm;