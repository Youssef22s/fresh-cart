import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { updateCartCount } from "./cartActions";
import { useCart } from "../_context/cartContext";

export default function QuantityControl({
  productId,
  initialCount,
}: {
  productId: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);
  const { updateNumberOfCartItems, NumberOfCartItems } = useCart();

  const handleUpdate = async (newCount: number, type: "inc" | "dec") => {
    if (newCount < 1) return;

    try {
      setLoading(true);

      await updateCartCount(productId, newCount);

      if (type === "inc") {
        updateNumberOfCartItems(NumberOfCartItems + 1);
      } else {
        updateNumberOfCartItems(NumberOfCartItems - 1);
      }

      setCount(newCount);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center w-fit rounded-xl border border-slate-200 bg-slate-50 p-1 shadow-inner">
      <button
        disabled={loading}
        onClick={() => handleUpdate(count - 1, "dec")}
        className="flex h-9 w-9 items-center justify-center text-slate-500 hover:text-slate-700 transition"
      >
        <Minus size={16} />
      </button>

      <span className="w-10 text-center text-sm font-semibold text-slate-900">
        {count}
      </span>

      <button
        disabled={loading}
        onClick={() => handleUpdate(count + 1, "inc")}
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C8E47] text-white hover:bg-green-700 transition"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
