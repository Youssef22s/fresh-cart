"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { useSession } from "next-auth/react";

export default function DesktopNav() {

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeDropdown = () => setIsDropdownOpen(false);

  return (
    <nav className="hidden xl:flex items-center gap-6 font-medium text-gray-700">
      <Link href="/" className="hover:text-green-600 cursor-pointer transition-colors">
        Home
      </Link>
      <Link href="/" className="hover:text-green-600 cursor-pointer transition-colors">
        Shop
      </Link>

      {/* Custom Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-1 hover:text-green-600 cursor-pointer focus:outline-none transition-colors"
          aria-expanded={isDropdownOpen}
        >
          <span>Categories</span>
          <IoIosArrowDown
            className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div
          className={`absolute top-full left-0 mt-4 w-56 bg-white rounded-md shadow-lg border border-gray-100 p-2 z-50 flex flex-col transition-all duration-200 origin-top ${
            isDropdownOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          {["All Categories", "Electronics", "Women's Fashion", "Men's Fashion", "Beauty & Health"].map((category) => (
            <Link
              key={category}
              href="/categories"
              className="block px-3 py-2 text-md rounded-md cursor-pointer transition-colors hover:bg-emerald-50 hover:text-emerald-600"
              onClick={closeDropdown}
            >
              {category}
            </Link>
          ))}
        </div>
      </div>

      <Link href="/brands" className="hover:text-green-600 cursor-pointer transition-colors">
        Brands
      </Link>
    </nav>
  );
}