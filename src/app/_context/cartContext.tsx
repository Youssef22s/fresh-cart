"use client";
import { CartResponse } from "@/api/types";
import { ReactNode, createContext, useContext, useState } from "react";

type CartContextType = {
  NumberOfCartItems: number;
  updateNumberOfCartItems: (num: number) => void;
};

const cartContextOBJ = createContext<CartContextType | null>(null);

export default function CartContextProvider({
  children,
  res,
}: {
  children: ReactNode;
  res: CartResponse | Error | undefined;
}) {
  const [NumberOfCartItems, setNumberOfCartItems] = useState(() => {
    return res === undefined
  ? 0
  : (res as CartResponse).products.reduce(
      (total, item) => total + item.count,
      0
    );
  });

  function updateNumberOfCartItems(num: number) {
    setNumberOfCartItems(num)
  }

  return (
    <cartContextOBJ.Provider value={{ NumberOfCartItems, updateNumberOfCartItems }}>
      {children}
    </cartContextOBJ.Provider>
  );
}

export function useCart(): CartContextType {
  const res = useContext(cartContextOBJ);

  if (!res) {
    throw new Error("useCart must be used within CartContextProvider");
  }

  return res;
}