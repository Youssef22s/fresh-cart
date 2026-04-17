"use client";

import { useState } from "react";
import { addProductToCart } from "@/app/cart/cartActions";
import { Plus, ShoppingCart } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useCart } from "@/app/_context/cartContext";
import { toast } from "sonner";

interface ATCProps {
  ItemId: string | undefined;
  pageName?: string;
}

export default function AddToCartBtn({ ItemId, pageName }: ATCProps) {
  const [loading, setLoading] = useState(false);
  const { updateNumberOfCartItems, NumberOfCartItems } = useCart();
  async function handleClick() {
    if (loading) return;

    try {
      setLoading(true);
      const res = await addProductToCart(ItemId);
      if (res === null) {
        toast.error("Error ocurred while adding item", {
          position: "bottom-right",
        });
      } else {
        toast.success("Item added successfully", {
          position: "bottom-right",
        });
        updateNumberOfCartItems(NumberOfCartItems + 1)
      }
    } finally {
      setLoading(false);
    }
  }

  if (pageName === "Home") {
    return (
      <button
        onClick={handleClick}
        disabled={loading}
        className={`flex items-center justify-center w-8 h-8 rounded-full text-white transition-colors
          ${
            loading
              ? "bg-[#15803d] cursor-not-allowed"
              : "bg-[#16a34a] hover:bg-[#15803d]"
          }`}
      >
        {loading ? <Spinner /> : <Plus size={18} strokeWidth={2.5} />}
      </button>
    );
  }

  if (pageName === "specificProductDetails") {
    return (
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex-1 h-12 flex items-center justify-center gap-2 bg-[#16a34a] text-white rounded-lg font-semibold hover:bg-[#15803d] transition-colors"
      >
        {loading ? (
          <Spinner />
        ) : (
          <>
            <ShoppingCart size={18} />
            Add to Cart
          </>
        )}
      </button>
    );
  }

  return null;
}
