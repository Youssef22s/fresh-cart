"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroImg from "@/assets/images/hero.svg";

import TopBar from "./TopBar";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

import { FiBox, FiLogOut, FiMenu, FiUser } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { MdHeadsetMic } from "react-icons/md";
import { FaCartShopping, FaRegHeart } from "react-icons/fa6";
import { signOut, useSession } from "next-auth/react";
import { FaRegIdCard } from "react-icons/fa";
import { useCart } from "@/app/_context/cartContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const session = useSession();
  const isUserAuth = session.status === "authenticated";
  const firstName = session.data?.user?.name;
  const userEmail = session.data?.user?.email;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { NumberOfCartItems } = useCart();

  const router = useRouter();
  async function handleSignOut() {
    await signOut({ redirect: false });
    router.refresh;
  }

  return (
    <>
      <TopBar />

      <header className="w-full border-b sticky top-0 z-40 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold">
            <Link href="/">
              <Image
                src={HeroImg}
                alt="FreshCart Logo"
                width={160}
                height={31}
                priority
              />
            </Link>
          </div>

          {/* Global Search */}
          <div className="hidden lg:flex w-[320px] relative">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="w-full pr-12 py-3 px-5 rounded-full bg-gray-50 border border-transparent focus:border-green-600 focus:bg-white placeholder-gray-400 outline-none transition-all"
            />
            <button
              type="button"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-green-600 hover:bg-green-700 h-9 w-9 transition-colors"
            >
              <IoSearch className="text-white" size={18} />
            </button>
          </div>

          <DesktopNav />

          {/* Right Section */}
          <div className="flex items-center gap-5">
            <div className="hidden lg:flex items-center gap-2">
              <div className="flex items-center justify-center text-green-600 rounded-full bg-emerald-50 h-9 w-9">
                <MdHeadsetMic size={18} />
              </div>
              <div className="text-xs leading-tight pe-3 border-e">
                <p className="text-gray-400">Support</p>
                <p className="font-semibold">24/7 Help</p>
              </div>
            </div>

            <div className="flex justify-center gap-8">
              <button className="focus:outline-none hover:text-green-600 transition-colors">
                <FaRegHeart
                  size={20}
                  className="cursor-pointer text-gray-500 hover:text-green-600 transition-colors"
                />
              </button>
              <Link
                href={"/cart"}
                className="relative flex items-center justify-center h-10 w-10 rounded-full hover:bg-slate-100 transition group"
              >
                <FaCartShopping
                  size={20}
                  className="text-slate-600 group-hover:text-[#1C8E47] transition-colors"
                />

                {isUserAuth && NumberOfCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 flex items-center justify-center text-[10px] font-bold text-white bg-[#1C8E47] rounded-full shadow">
                    {NumberOfCartItems}
                  </span>
                )}
              </Link>
            </div>

            <div className="hidden lg:block relative">
              {isUserAuth ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center focus:outline-none"
                  >
                    <FaRegIdCard
                      size={20}
                      className={`cursor-pointer ms-4 transition-colors ${
                        isDropdownOpen
                          ? "text-green-600"
                          : "text-gray-500 hover:text-green-600"
                      }`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 top-full mt-4 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 flex flex-col overflow-hidden">
                      <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                        <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                          <FiUser size={24} />
                        </div>
                        <div className="flex flex-col overflow-hidden">
                          <span className="font-bold text-gray-800 text-base truncate">
                            {firstName}
                          </span>
                          <span className="text-sm text-gray-400 truncate">
                            {userEmail}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col py-2 border-b border-gray-100">
                        <Link
                          href="/allorders"
                          className="flex items-center gap-3 px-5 py-3 text-slate-600 hover:bg-gray-50 transition-colors"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <FiBox size={18} className="text-slate-400" />
                          <span className="font-medium">My Orders</span>
                        </Link>
                      </div>
                      <div className="py-2">
                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-3 px-5 py-3 text-red-500 hover:bg-red-50 transition-colors text-left"
                        >
                          <FiLogOut size={18} />
                          <span className="font-medium">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/signin"
                  className="hover:text-black transition-colors"
                >
                  <button className="font-semibold flex text-white bg-green-600 hover:bg-green-700 rounded-full px-6 py-3 items-center gap-2 transition-colors">
                    <FiUser />
                    Sign In
                  </button>
                </Link>
              )}
            </div>

            {/* Mobile Menu Trigger */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="flex items-center justify-center rounded-full bg-green-600 hover:bg-green-700 h-10 w-10 transition-colors"
                aria-label="Open Menu"
              >
                <FiMenu size={20} color="white" className="font-bold" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
