import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import bee from "../assets/bee.webp";

import img from "../assets/img2.jpg";
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  //corosel
  const carouselImages = [
  "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  "https://images.unsplash.com/photo-1521334884684-d80222895322",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
];

const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  }, 3000); // change every 3 sec

  return () => clearInterval(interval);
}, []);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("rememberedUsername");
    if (saved) {
      setUsername(saved);
      setRemember(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username === "user" && password === "password") {
      remember
        ? localStorage.setItem("rememberedUsername", username)
        : localStorage.removeItem("rememberedUsername");

      login();
      navigate("/products");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* LEFT: FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
        <div className="relative max-w-md w-full text-white">
    {/* 🐝 Flying Bee */}
<div className="absolute -left-20 top-10 animate-fly z-10">
  <img
    src={bee}
    alt="Flying Bee"
    className="w-[60px] h-[60px] object-contain drop-shadow-[0_0_12px_rgba(255,214,0,0.8)]"
  />
</div>


<h1 className="text-3xl font-bold mb-2 opacity-0 animate-fadeSlide [animation-fill-mode:forwards]">
  Welcome back to{" "}
  <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradientMove">
    ShopSphere !
  </span>
</h1>


<p className="text-gray-400 mb-8 opacity-0 animate-fadeUp [animation-delay:200ms] [animation-fill-mode:forwards]">
  Ready to dive into new classes, events, and experiences? Let’s go!
</p>



          {error && (
            <div className="mb-4 text-sm text-red-400 bg-red-950 p-2 rounded">
              {error}
            </div>
          )}
<div className="opacity-0 animate-fadeUp [animation-delay:400ms] [animation-fill-mode:forwards]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-400">User name</label>
              <input
                type="text"
                placeholder="Enter your username"
                className="mt-1 w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <label className="text-sm text-gray-400">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="mt-1 w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 pr-12 text-sm focus:outline-none focus:border-yellow-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-9 text-gray-400 text-sm"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-400">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-yellow-400"
                />
                Remember me
              </label>

              <button
                type="button"
                className="text-yellow-400 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* SIGN IN */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition py-3 rounded-lg font-semibold"
            >
              Sign in
            </button>

            {/* GUEST */}
            <p className="text-center text-sm text-yellow-400 cursor-pointer hover:underline">
              Continue As Guest
            </p>
          </form>
          </div>
        </div>
      </div>

      {/* RIGHT: IMAGE */}
      
      <div className="hidden lg:block w-1/2 relative">
        <img
          src={img}
          alt="City"
          className="absolute inset-0 w-full h-full object-cover blur-[1.5px]"

        />
      </div>
    </div>
  );
};

export default Login;
