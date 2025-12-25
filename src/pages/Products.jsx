import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo, useEffect } from "react";
import { fetchProducts } from "../api/products";
import { motion } from "framer-motion";
import ParticleBackground from "../components/ParticleBackground";
import { ShoppingBag } from "lucide-react";

import { User, LogOut, ChevronDown } from "lucide-react";

// import shoppingImg from "../assets/shopping.png";
// import shopping from "../assets/shopping1.png";


const Products = () => {
  const navigate = useNavigate();
  const [openProfile, setOpenProfile] = useState(false);

const handleLogout = () => {
 
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // Optional: clear sessionStorage if used
  sessionStorage.clear();

  // Redirect to login
  navigate("/login");
};
  const { data: products = [], isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const categories = useMemo(() => {
    return ["all", ...new Set(products.map((p) => p.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchTitle = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "all" || product.category === category;

      return matchTitle && matchCategory;
    });
  }, [products, search, category]);

  // reset page when filters/search change
  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading products...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error.message}
      </div>
    );
  }

return (
  <>
    {/* 🌌 THREE.JS PARTICLE BACKGROUND */}
    <ParticleBackground />

    {/* 🌟 FOREGROUND CONTENT */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen bg-black/80 p-6"
    >
     {/* HEADER BAR */}
{/* HEADER BAR */}
<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10 gap-6">
  
  {/* LEFT: ICON + TITLE */}
  <div className="flex items-center gap-4">
    
    {/* SHOPPING ICON */}
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.15, rotate: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-3 rounded-xl bg-gray-900/80 backdrop-blur-lg shadow-lg"
    >
      <ShoppingBag className="w-7 h-7 text-yellow-400" />
    </motion.div>

    {/* TITLE */}
    <h1 className="text-4xl font-extrabold text-white tracking-wide">
      Explore Products
    </h1>
  </div>

  {/* RIGHT: SEARCH + FILTER */}
  <div className="flex items-center gap-4">

{/* SEARCH WITH CLEAR BUTTON */}
<div className="relative w-48 md:w-64">
  <motion.input
    type="text"
    placeholder="Search..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    whileFocus={{ scale: 1.03 }}
    className="w-full h-11
               pl-4 pr-11
               rounded-xl
               bg-gray-900/80 text-white
               placeholder-gray-400
               focus:ring-2 focus:ring-yellow-400
               outline-none"
  />

  {/* CLEAR (X) BUTTON */}
  {search && (
    <motion.button
      onClick={() => setSearch("")}
      className="absolute right-3
                 top-1/2 -translate-y-1/2
                 w-6 h-6
                 flex items-center justify-center
                 rounded-full
                 text-gray-400
                 hover:text-black
                 hover:bg-yellow-400
                 transition"
      aria-label="Clear search"
    >
      ✕
    </motion.button>
  )}
</div>




  <motion.select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    whileHover={{ scale: 1.05 }}
    className="px-4 py-2 rounded-xl
               bg-gray-900/80 text-white
               focus:ring-2 focus:ring-yellow-400
               outline-none"
  >
    {categories.map((cat) => (
      <option key={cat} value={cat}>
        {cat.charAt(0).toUpperCase() + cat.slice(1)}
      </option>
    ))}
  </motion.select>

  {/* LOGOUT BUTTON */}
 {/* PROFILE DROPDOWN */}
<div className="relative">
  <motion.button
    onClick={() => setOpenProfile((prev) => !prev)}
    whileHover={{ scale: 1.05 }}
    className="flex items-center gap-2 px-4 py-2 rounded-xl
               bg-gray-900/80 text-white
               backdrop-blur-lg shadow-lg"
  >
    <User className="w-5 h-5 text-yellow-400" />
    <span className="hidden sm:block">Profile</span>
    <ChevronDown className={`w-4 h-4 transition ${openProfile ? "rotate-180" : ""}`} />
  </motion.button>

  {/* DROPDOWN MENU */}
  {openProfile && (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute right-0 mt-3 w-44
                 bg-gray-900/95 backdrop-blur-xl
                 rounded-xl shadow-xl border border-gray-700
                 overflow-hidden z-50"
    >
      <button
        onClick={() => {
          setOpenProfile(false);
          navigate("/profile"); // optional
        }}
        className="w-full px-4 py-3 text-left text-white
                   hover:bg-gray-800 transition"
      >
        My Profile
      </button>

      <button
        onClick={handleLogout}
        className="w-full px-4 py-3 text-left text-red-400
                   hover:bg-red-500/10 transition
                   flex items-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </motion.div>
  )}
</div>

</div>

</div>

{/* HERO SECTION */}
<div className="relative mb-20 overflow-hidden rounded-3xl">

  {/* 🔹 BACKGROUND IMAGE */}
  <motion.img
    initial={{ scale: 1.1, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1 }}
    src="https://img.freepik.com/premium-photo/shopping-online-hd-8k-wallpaper-stock-photographic-image_890746-30410.jpg"
    alt="Shopping background"
    className="absolute inset-0 w-full h-full object-cover
               blur-sm brightness-50 scale-105"
  />

  {/* 🔹 DARK GRADIENT OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-r
                  from-black/80 via-black/60 to-black/30" />

  {/* 🔹 CONTENT */}
  <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12
                  items-center px-8 py-16">

    {/* LEFT: TEXT CONTENT */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="space-y-6 max-w-xl"
    >
      <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
        Smart Shopping, <br />
        <span className="text-yellow-400">Simplified</span>
      </h2>

      <p className="text-gray-200 text-lg leading-relaxed">
        Discover premium products curated for quality, style, and value.
        Enjoy a seamless shopping experience designed to save your time
        and elevate your lifestyle.
      </p>

      <ul className="text-gray-300 space-y-2">
        <li> Hand-picked collections</li>
        <li> Fast & reliable delivery</li>
        <li> Secure payments</li>
      </ul>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-2 px-8 py-4
                   rounded-2xl bg-yellow-400 text-black
                   font-semibold text-lg shadow-xl
                   hover:bg-yellow-300 transition"
      >
        Start Shopping
      </motion.button>
    </motion.div>

    {/* RIGHT: EMPTY SPACE FOR BALANCE (OPTIONAL) */}
    <div className="hidden lg:block" />
  </div>
</div>



      {/* PRODUCTS GRID */}
      <motion.div
        layout
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
        className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {paginatedProducts.map((product) => (
          <motion.div
            key={product.id}
            layout
            onClick={() => navigate(`/products/${product.id}`)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.35 }}
            className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl p-4 cursor-pointer shadow-lg hover:shadow-yellow-500/30"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400/10 via-transparent to-purple-500/10 blur-xl" />

            <img
              src={product.image}
              alt={product.title}
              className="relative h-44 w-full object-contain mb-4 bg-white rounded-xl"
            />

            <h2 className="relative text-sm text-white font-semibold line-clamp-2">
              {product.title}
            </h2>

            <p className="relative text-yellow-400 font-bold mt-2 text-lg">
              ${product.price.toFixed(2)}
            </p>

            <p className="relative text-xs text-gray-400 mt-1">
              {product.category}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* PAGINATION CONTROLS */}
      <div className="mt-8 flex items-center justify-between">
        <div className="text-sm text-gray-300">
          Showing {(page - 1) * PAGE_SIZE + 1} - {Math.min(page * PAGE_SIZE, filteredProducts.length)} of {filteredProducts.length}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded-md bg-gray-800 text-white disabled:opacity-50"
          >
            Prev
          </button>

          <div className="hidden sm:flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1 rounded-md ${p === page ? "bg-yellow-400 text-black" : "bg-gray-800 text-white"}`}
                >
                  {p}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded-md bg-gray-800 text-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  </>
);


};

export default Products;
