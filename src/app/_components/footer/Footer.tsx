import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-950 text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Logo + description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-white text-green-600 font-bold px-4 py-2 rounded-md text-lg">
                🛒 FreshCart
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <div className="space-y-3 text-gray-400 text-sm">
              <p>📞 +1 (800) 123-4567</p>
              <p>✉️ support@freshcart.com</p>
              <p>📍 123 Commerce Street, New York, NY 10001</p>
            </div>

            {/* Social icons */}
            <div className="flex gap-4 mt-6">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">
                f
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">
                t
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">
                i
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">
                y
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-5">Shop</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">All Products</li>
              <li className="hover:text-white cursor-pointer">Categories</li>
              <li className="hover:text-white cursor-pointer">Brands</li>
              <li className="hover:text-white cursor-pointer">Electronics</li>
              <li className="hover:text-white cursor-pointer">Men's Fashion</li>
              <li className="hover:text-white cursor-pointer">
                Women's Fashion
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-semibold mb-5">Account</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">My Account</li>
              <li className="hover:text-white cursor-pointer">Order History</li>
              <li className="hover:text-white cursor-pointer">Wishlist</li>
              <li className="hover:text-white cursor-pointer">Shopping Cart</li>
              <li className="hover:text-white cursor-pointer">Sign In</li>
              <li className="hover:text-white cursor-pointer">
                Create Account
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-5">Support</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">Help Center</li>
              <li className="hover:text-white cursor-pointer">Shipping Info</li>
              <li className="hover:text-white cursor-pointer">
                Returns & Refunds
              </li>
              <li className="hover:text-white cursor-pointer">Track Order</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-5">Legal</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white cursor-pointer">
                Terms of Service
              </li>
              <li className="hover:text-white cursor-pointer">Cookie Policy</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 FreshCart. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span>💳 Visa</span>
            <span>💳 Mastercard</span>
            <span>💳 PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
