"use client";
import { CartResponse } from "@/api/types";
import { ReactNode, createContext, useContext, useState } from "react";

type CartContextType = {
  NumberOfCartItems: number;
  updateNumberOfCartItems: (num: number) => void;
  cartItems: any[];
  setCartItems: (items: any[]) => void;
  totalCartPrice: number;
  setTotalCartPrice: (price: number) => void;
};

const cartContextOBJ = createContext<CartContextType | null>(null);

export default function CartContextProvider({
  children,
  res,
}: {
  children: ReactNode;
  res: CartResponse | Error | undefined;
}) {
  const isErrorOrUndefined = res === undefined || res instanceof Error;
  const validRes = !isErrorOrUndefined ? (res as CartResponse) : null;

  const [NumberOfCartItems, setNumberOfCartItems] = useState(() => {
    return validRes
      ? validRes.products.reduce((total, item) => total + item.count, 0)
      : 0;
  });

  const [cartItems, setCartItems] = useState<any[]>(() => {
    return validRes ? validRes.products : [];
  });

  const [totalCartPrice, setTotalCartPrice] = useState<number>(() => {
    return validRes ? validRes.totalCartPrice : 0;
  });

  function updateNumberOfCartItems(num: number) {
    setNumberOfCartItems(num);
  }

  return (
    <cartContextOBJ.Provider
      value={{
        NumberOfCartItems,
        updateNumberOfCartItems,
        cartItems,
        setCartItems,
        totalCartPrice,
        setTotalCartPrice,
      }}
    >
      {children}
    </cartContextOBJ.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(cartContextOBJ);

  if (!context) {
    throw new Error("useCart must be used within CartContextProvider");
  }

  return context;
}
