import Link from "next/link";
import { FiMail, FiUser } from "react-icons/fi";
import { FaPhoneAlt, FaGift, FaTruck } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa6";
import { getServerSession } from "next-auth";
import { useSession } from "next-auth/react";
import SignOutButton from "./SignOutButton";

export default function TopBar() {
  const session = useSession();
  const firstName = session.data?.user?.name;
  const isUserAuth = session.status === "authenticated";

  return (
    <div className="text-sm hidden border-b lg:block bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
        <div className="flex items-center gap-6 text-gray-500">
          <div className="flex items-center gap-2">
            <FaTruck className="text-[rgb(22,163,73)]" />
            Free Shipping on Orders 500 EGP
          </div>
          <div className="flex items-center gap-2">
            <FaGift className="text-[rgb(22,163,73)]" />
            New Arrivals Daily
          </div>
        </div>

        <div className="flex items-center gap-6 text-gray-500">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <FaPhoneAlt size={14} />
              +1 (800) 123-4567
            </div>
            <div className="flex items-center gap-2">
              <FiMail size={14} />
              support@freshcart.com
            </div>
          </div>

          <div className="border-l pl-5 flex items-center gap-5">
            <Link
              href={isUserAuth ? "/profile" : "/signin"}
              className="flex items-center gap-1 hover:text-black transition-colors"
            >
              <FiUser size={14} />
              {isUserAuth ? firstName : "Sign In"}
            </Link>

            {isUserAuth ? (
              <SignOutButton />
            ) : (
              <>
                <Link
                  href="/register"
                  className="flex items-center gap-1 hover:text-black transition-colors"
                >
                  <FaUserPlus size={14} />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
