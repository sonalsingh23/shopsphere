import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProductById, updateProduct, deleteProduct } from "../api/products";
import { useState } from "react";
import HeroBackground from "../components/HeroBackground";


const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch single product
  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
     refetchOnMount: "always",
  });

  // Local edit state
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  // UPDATE mutation
const updateMutation = useMutation({
  mutationFn: updateProduct,
  onSuccess: (updatedProduct) => {
    // ✅ Update single product cache
    queryClient.setQueryData(["product", id], (old) => ({
      ...old,
      ...updatedProduct,
    }));

    // ✅ Update products list cache
    queryClient.setQueryData(["products"], (old = []) =>
      old.map((p) =>
        p.id === updatedProduct.id
          ? { ...p, ...updatedProduct }
          : p
      )
    );

    setIsEditing(false);
  },
});



  // DELETE mutation
  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      // Remove from products list cache
      queryClient.setQueryData(["products"], (old) =>
        old?.filter((p) => p.id !== Number(id))
      );

      navigate("/products");
    },
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading product...
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        Failed to load product
      </div>
    );
  }

 return (
  <div className="min-h-screen bg-black text-white">

    {/* BACK BUTTON */}
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="text-yellow-400 hover:underline"
      >
        ← Back to Products
      </button>
    </div>

    {/* HERO BACKGROUND (SAME STYLE AS PRODUCTS PAGE) */}
    <HeroBackground>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT: PRODUCT IMAGE */}
        <div className="bg-white rounded-3xl p-6 shadow-2xl">
          <img
            src={product.image}
            alt={product.title}
            className="h-72 w-full object-contain"
          />
        </div>

        {/* RIGHT: PRODUCT DETAILS */}
        <div className="space-y-6">

          {!isEditing ? (
            <>
              <h1 className="text-4xl font-extrabold">
                {product.title}
              </h1>

              <p className="text-gray-300 leading-relaxed">
                {product.description}
              </p>

              <p className="text-yellow-400 text-2xl font-bold">
                ${product.price}
              </p>

              <p className="text-sm text-gray-400">
                Category: {product.category}
              </p>

              <div className="text-sm">
                ⭐ {product.rating.rate} / 5
                <span className="text-gray-400 ml-2">
                  ({product.rating.count} reviews)
                </span>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setTitle(product.title);
                    setPrice(product.price);
                  }}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this product?")) {
                      deleteMutation.mutate(product.id);
                    }
                  }}
                  className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 transition"
                >
                  Delete
                </button>
              </div>
            </>
          ) : (
            <>
              {/* EDIT FORM */}
              <div className="space-y-4">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700"
                  placeholder="Product title"
                />

                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700"
                  placeholder="Price"
                />

                <div className="flex gap-4">
                  <button
                    onClick={() =>
                      updateMutation.mutate({
                        id: product.id,
                        data: {
                          title,
                          price: Number(price),
                          description: product.description,
                          category: product.category,
                        },
                      })
                    }
                    className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 transition"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
                  >
                    Cancel
                  </button>
                </div>

                {updateMutation.isLoading && (
                  <p className="text-yellow-400">Updating product...</p>
                )}
              </div>
            </>
          )}

          {deleteMutation.isLoading && (
            <p className="text-red-400">Deleting product...</p>
          )}
        </div>
      </div>
    </HeroBackground>
  </div>
);

};

export default ProductDetail;
