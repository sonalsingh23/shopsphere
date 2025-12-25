import { motion } from "framer-motion";

const HeroBackground = ({ children }) => {
  return (
    <div className="relative mb-20 overflow-hidden rounded-3xl">

      {/* BACKGROUND IMAGE */}
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        src="https://img.freepik.com/premium-photo/shopping-online-hd-8k-wallpaper-stock-photographic-image_890746-30410.jpg"
        alt="Shopping background"
        className="absolute inset-0 w-full h-full object-cover
                   blur-sm brightness-50 scale-105"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r
                      from-black/80 via-black/60 to-black/30" />

      {/* CONTENT */}
      <div className="relative px-8 py-16">
        {children}
      </div>
    </div>
  );
};

export default HeroBackground;
