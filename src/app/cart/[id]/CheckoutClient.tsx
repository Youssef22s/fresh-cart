"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart } from "@/app/_context/cartContext";
import { createCashOrder, createOnlineOrder } from "../cartActions";

import CheckoutHeader from "./components/CheckoutHeader";
import ShippingAddress from "./components/ShippingAddress";
import PaymentMethodSelection from "./components/PaymentMethodSelection";
import OrderSummary from "./components/OrderSummary";
import { CartResponse } from "@/api/types";

export default function CheckoutClient({
  id,
  userCart,
}: {
  id: string;
  userCart: CartResponse;
}) {
  const cityRef = useRef<HTMLInputElement>(null);
  const postalCodeRef = useRef<HTMLInputElement>(null);
  const streetRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const nav = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");

  const { updateNumberOfCartItems, totalCartPrice } = useCart();

  const itemsCount =
    userCart.products?.reduce(
      (total: number, item: any) => total + (item.count || item.qty || 1),
      0
    ) || 0;

  let shippingPrice = 100;
  let taxes = 20;

  if (paymentMethod === "online") {
    shippingPrice = 0;
    taxes = 0;
  }

  const finalTotal = (totalCartPrice || 0) + shippingPrice + taxes;

  async function handlePlaceOrder() {
    const orderData = {
      shippingAddress: {
        details: streetRef.current?.value || "",
        phone: phoneRef.current?.value || "",
        city: cityRef.current?.value || "",
        postalCode: postalCodeRef.current?.value || "",
      },
    };

    let res = null;

    if (paymentMethod === "cod") {
      res = await createCashOrder(id, orderData);
      if (res === null) {
        toast.error("Error occurred while creating an order", {
          position: "bottom-right",
        });
      } else {
        toast.success("Order created successfully", {
          position: "bottom-right",
        });
        updateNumberOfCartItems(0);
        nav.replace("/allorders");
      }
    } else {
      res = await createOnlineOrder(id, orderData);
      updateNumberOfCartItems(0);
      window.location.href = `${res.session.url}`;
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 font-sans text-gray-800">
      <CheckoutHeader />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ShippingAddress
            cityRef={cityRef}
            postalCodeRef={postalCodeRef}
            streetRef={streetRef}
            phoneRef={phoneRef}
          />

          <PaymentMethodSelection
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
          />
        </div>

        <div className="lg:col-span-1">
          <OrderSummary
            cartItems={userCart.products}
            itemsCount={itemsCount}
            totalCartPrice={totalCartPrice}
            shippingPrice={shippingPrice}
            taxes={taxes}
            finalTotal={finalTotal}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </div>
    </div>
  );
}
