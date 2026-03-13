import React from "react";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200">
      {/* Top Bar */}
      <div className="bg-gray-100 text-sm text-gray-600">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              🚚 Free Shipping on Orders 500 EGP
            </span>

            <span className="flex items-center gap-2">
              🎁 New Arrivals Daily
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span>📞 +1 (800) 123-4567</span>
            <span>✉️ support@freshcart.com</span>

            <div className="flex items-center gap-4 border-l pl-6">
              <button className="hover:text-black">Sign In</button>
              <button className="hover:text-black">Sign Up</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold text-gray-800">
            <span className="text-green-600 text-3xl">🛒</span>
            FreshCart
          </div>

          {/* Search */}
          <div className="hidden lg:flex items-center flex-1 max-w-xl mx-10">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="w-full border border-gray-300 rounded-l-full px-5 py-2 focus:outline-none"
            />

            <button className="bg-green-600 text-white px-5 py-2 rounded-r-full hover:bg-green-700">
              🔍
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-gray-700 font-medium">
            <a className="hover:text-green-600 cursor-pointer">Home</a>
            <a className="hover:text-green-600 cursor-pointer">Shop</a>
            <a className="hover:text-green-600 cursor-pointer">Categories ▾</a>
            <a className="hover:text-green-600 cursor-pointer">Brands</a>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              🎧
              <div className="flex flex-col leading-tight">
                <span className="text-xs">Support</span>
                <span className="font-semibold text-gray-800">24/7 Help</span>
              </div>
            </div>

            <button className="text-xl">♡</button>

            <button className="text-xl">🛒</button>

            <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
