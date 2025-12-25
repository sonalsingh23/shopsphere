/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeSlide: {
          "0%": { opacity: 0, transform: "translateX(-20px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        gradientMove: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        fly: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "25%": { transform: "translate(10px, -15px) rotate(5deg)" },
          "50%": { transform: "translate(20px, -5px) rotate(-5deg)" },
          "75%": { transform: "translate(10px, 5px) rotate(3deg)" },
        },
      },
      animation: {
        fadeSlide: "fadeSlide 0.8s ease-out forwards",
        fadeUp: "fadeUp 0.8s ease-out forwards",
        gradientMove: "gradientMove 4s ease infinite",
        fly: "fly 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};