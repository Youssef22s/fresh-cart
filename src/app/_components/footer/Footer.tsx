import Image from "next/image";
import HeroImg from "@/assets/images/hero.svg";

import { RotateCcw, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaTruck,
  FaShieldAlt,
  FaPhone,
} from "react-icons/fa";
import { IoIosCard } from "react-icons/io";
import { MdHeadsetMic } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full font-sans">
      {/* --- Top Features Bar --- */}
      <div className="bg-[#f0fdf4] py-6 border-t-2  border-[#dcfce7]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#dcfce7] text-[#16A349]">
              <FaTruck size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1e293b] text-[14px] leading-tight">
                Free Shipping
              </span>
              <span className="text-[12px] text-slate-500">
                On orders over 500 EGP
              </span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#dcfce7] text-[#16A349]">
              <RotateCcw size={20} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1e293b] text-[14px] leading-tight">
                Easy Returns
              </span>
              <span className="text-[12px] text-slate-500">
                14-day return policy
              </span>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#dcfce7] text-[#16A349]">
              <FaShieldAlt size={20} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1e293b] text-[14px] leading-tight">
                Secure Payment
              </span>
              <span className="text-[12px] text-slate-500">
                100% secure checkout
              </span>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#dcfce7] text-[#16A349]">
              <MdHeadsetMic size={20} strokeWidth={1} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1e293b] text-[14px] leading-tight">
                24/7 Support
              </span>
              <span className="text-[12px] text-slate-500">
                Contact us anytime
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Main Dark Footer --- */}
      <div className="bg-[#111828] pt-10 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 lg:gap-x-8 mb-10">
            {/* Column 1: Brand & Contact */}
            <div className="lg:col-span-4 pr-4">
              {/* Logo Pill */}
              <div className="bg-white items-center rounded-lg px-3 py-2 w-fit">
                <Image
                  src={HeroImg}
                  alt="FreshCart Logo"
                  width={160}
                  height={31}
                />
              </div>

              <p className="text-[#99A1AF] text-[13px] leading-relaxed py-6">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              <div className="flex flex-col gap-3 text-[#99A1AF] text-[13px] mb-8">
                <div className="flex items-center gap-3">
                  <FaPhone size={15} className="text-[#22c55e]" />
                  <span className="hover:text-[#22c55e] cursor-pointer">
                    +1 (800) 123-4567
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={15} className="text-[#22c55e]" />
                  <span className="hover:text-[#22c55e] cursor-pointer">
                    support@freshcart.com
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <FaLocationDot
                    size={15}
                    className="text-[#22c55e] shrink-0 mt-0.5"
                  />
                  <span>123 Commerce Street, New York, NY 10001</span>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1e293b] text-[#99A1AF] hover:bg-[#16A349] hover:text-white transition-colors"
                >
                  <FaFacebookF size={16} />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1e293b] text-[#99A1AF] hover:bg-[#16A349] hover:text-white transition-colors"
                >
                  <FaTwitter size={16} />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1e293b] text-[#99A1AF] hover:bg-[#16A349] hover:text-white transition-colors"
                >
                  <FaInstagram size={16} />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1e293b] text-[#99A1AF] hover:bg-[#16A349] hover:text-white transition-colors"
                >
                  <FaYoutube size={16} />
                </a>
              </div>
            </div>

            {/* Column 2: Shop */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold text-[15px] mb-5">
                Shop
              </h3>
              <ul className="flex flex-col gap-3.5 text-[13px] text-[#99A1AF]">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    All Products
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Categories
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Brands
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Electronics
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Men's Fashion
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Women's Fashion
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Account */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold text-[15px] mb-5">
                Account
              </h3>
              <ul className="flex flex-col gap-3.5 text-[13px] text-[#99A1AF]">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    My Account
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Order History
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Wishlist
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Shopping Cart
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Sign In
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Create Account
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Support */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold text-[15px] mb-5">
                Support
              </h3>
              <ul className="flex flex-col gap-3.5 text-[13px] text-[#99A1AF]">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Returns & Refunds
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Track Order
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Legal */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-semibold text-[15px] mb-5">
                Legal
              </h3>
              <ul className="flex flex-col gap-3.5 text-[13px] text-[#99A1AF]">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#22c55e] transition-colors"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* --- Bottom Bar --- */}
          <div className="pt-6 border-t border-[#1E2938] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#64748b] text-[13px]">
              © 2026 FreshCart. All rights reserved.
            </p>

            <div className="flex items-center gap-5 text-[#64748b]">
              <div className="flex items-center gap-1.5 hover:text-[#99A1AF] transition-colors cursor-pointer">
                <IoIosCard />
                <span className="text-[12px] font-medium">Visa</span>
              </div>
              <div className="flex items-center gap-1.5 hover:text-[#99A1AF] transition-colors cursor-pointer">
                <IoIosCard />
                <span className="text-[12px] font-medium">Mastercard</span>
              </div>
              <div className="flex items-center gap-1.5 hover:text-[#99A1AF] transition-colors cursor-pointer">
                <IoIosCard />
                <span className="text-[12px] font-medium">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
