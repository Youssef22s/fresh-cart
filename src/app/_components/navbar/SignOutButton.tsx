"use client";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaSignOutAlt } from "react-icons/fa";

export default function SignOutButton() {
  const router = useRouter();
  async function handleSignOut() {
    await signOut({ redirect: false });
    router.refresh
  }
  return (
    <>
      <button onClick={handleSignOut} className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
        <FaSignOutAlt />
        <div>Sign Out</div>
      </button>
    </>
  );
}
