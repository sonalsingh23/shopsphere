import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

const AnimatedCart = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.15, rotate: -5 }}
      whileTap={{ scale: 0.95 }}
      className="relative cursor-pointer p-3 rounded-full bg-gray-900/80 backdrop-blur-lg shadow-lg hover:shadow-yellow-400/30"
    >
      <ShoppingCart className="text-yellow-400 w-6 h-6" />

      {/* CART COUNT (STATIC FOR NOW) */}
      <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
        0
      </span>
    </motion.div>
  );
};

export default AnimatedCart;
