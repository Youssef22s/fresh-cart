"use client";

import { Trash2 } from "lucide-react";
import { removeCartElement } from "./cartActions";
import { toast } from "sonner";
import { useCart } from "../_context/cartContext";

export default function RemoveProductButton({ id }: { id: string }) {
  const { updateNumberOfCartItems, NumberOfCartItems } = useCart();

  async function handleRemoveElement() {
    const res = await removeCartElement(id);
    if (res === null) {
      toast.error("Error ocurred while removing item", {
        position: "bottom-right",
      });
    } else {
      updateNumberOfCartItems(NumberOfCartItems - 1);
      toast.success("Item removed successfully", {
        position: "bottom-right",
      });
    }
  }
  return (
    <>
      <button
        onClick={handleRemoveElement}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 hover:scale-105 active:scale-95 transition-all"
      >
        <Trash2 size={18} />
      </button>
    </>
  );
}
