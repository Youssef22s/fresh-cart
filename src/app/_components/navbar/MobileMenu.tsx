"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroImg from "@/assets/images/hero.svg";
import { FiX, FiSearch, FiHeart, FiShoppingCart } from "react-icons/fi";
import { MdHeadsetMic } from "react-icons/md";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet Content */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-75 max-w-[85vw] bg-white z-50 overflow-y-auto lg:hidden transition-transform duration-300 ease-in-out shadow-xl flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2 text-2xl font-bold">
            <Image src={HeroImg} alt="FreshCart Logo" width={160} height={31} />
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
            aria-label="Close Menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="pb-5 px-5 mt-5 border-b border-gray-100">
          <div className="relative flex items-center w-full h-12 rounded-lg border border-gray-200 bg-white p-1 focus-within:border-green-600 transition-colors">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full h-full pl-3 pr-2 outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
            />
            <button className="h-10 w-12 flex items-center justify-center bg-green-600 rounded-md text-white hover:bg-green-700 transition-colors">
              <FiSearch size={18} />
            </button>
          </div>
        </div>

        <div className="flex pb-4 mt-2 flex-col gap-1 px-4 border-b border-gray-100 text-[#334155]">
          {["Home", "Shop", "Categories", "Brands"].map((link) => (
            <Link
              key={link}
              href="/"
              onClick={onClose}
              className="text-lg font-medium py-3 px-3 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
            >
              {link}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-1 py-5 px-5 border-b border-gray-100">
          <Link href="/" onClick={onClose} className="flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-red-50 hover:text-red-500 group transition-colors">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-red-50 text-[#ef4444] group-hover:bg-red-100 transition-colors">
              <FiHeart size={20} />
            </div>
            <span className="text-lg font-medium text-[#334155] group-hover:text-red-500 transition-colors">Wishlist</span>
          </Link>
          <Link href="/" onClick={onClose} className="flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 group transition-colors">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-green-50 text-green-600 group-hover:bg-green-100 transition-colors">
              <FiShoppingCart size={20} />
            </div>
            <span className="text-lg font-medium text-[#334155] group-hover:text-emerald-600 transition-colors">Cart</span>
          </Link>
        </div>

        <div className="px-5 mt-auto flex flex-col gap-5 py-8">
          <div className="flex gap-2">
            <Link href="/signin" className="flex-1" onClick={onClose}>
              <button className="w-full py-3 text-center text-white bg-green-600 rounded-xl font-bold hover:bg-green-700 transition-colors">Sign In</button>
            </Link>
            <Link href="/register" className="flex-1" onClick={onClose}>
              <button className="w-full py-3 text-center text-green-600 bg-white border-2 border-green-600 rounded-xl font-bold hover:bg-green-50 transition-colors">Sign Up</button>
            </Link>
          </div>
          <div className="p-4 rounded-xl bg-[#f8fafc] border border-gray-100 flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#dcfce7] text-[#166534]">
              <MdHeadsetMic size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1e293b] text-md">Need Help?</span>
              <span className="text-md font-medium text-green-600 cursor-pointer hover:underline">Contact Support</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}