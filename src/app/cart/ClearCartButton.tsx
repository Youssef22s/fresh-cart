'use client'

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { clearCart } from "./cartActions";
import { useCart } from "../_context/cartContext";


export default function ClearCartButton() {
  const [loading, setLoading] = useState(false);
  const { updateNumberOfCartItems } = useCart();

  const handleClearCart = async () => {
    try {
      setLoading(true);

      await clearCart();
      updateNumberOfCartItems(0);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClearCart}
      disabled={loading}
      className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-600 disabled:opacity-50"
    >
      <Trash2 size={16} />
      {loading ? "Clearing..." : "Clear all items"}
    </button>
  );
}