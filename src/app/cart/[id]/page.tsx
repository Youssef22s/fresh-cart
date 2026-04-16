"use client";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Info,
  MapPin,
  Phone,
  CreditCard,
  Banknote,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Circle,
  Hash,
  Building2,
  Truck,
  RotateCcw,
  FileText,
  Package,
  Receipt,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";
import { createCashOrder } from "../cartActions";
import { useCart } from "@/app/_context/cartContext";
import { toast } from "sonner";

export default function CheckoutPage() {
  const cityRef = useRef<HTMLInputElement>(null);
  const postalCodeRef = useRef<HTMLInputElement>(null);
  const streetRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const { id } = useParams();

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");

  const { updateNumberOfCartItems, cartItems, totalCartPrice } = useCart();

  const nav = useRouter();

  const itemsCount =
    cartItems?.reduce(
      (total: number, item: any) => total + (item.count || item.qty || 1),
      0
    ) || 0;

  const shippingPrice = 100;
  const taxes = 20;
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

    const res = await createCashOrder(id?.toString() || "", orderData);
    if (res === null) {
      toast.error("Error ocurred while creating an order", {
        position: "bottom-right",
      });
    } else {
      toast.success("Order created successfully", {
        position: "bottom-right",
      });
      updateNumberOfCartItems(0);
      nav.replace("/myorders");
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto flex items-center gap-2 text-xs text-gray-500 mb-6 font-medium">
        <span>Home</span> / <span>Cart</span> /{" "}
        <span className="text-gray-900">Checkout</span>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#1b8b44] p-2.5 rounded-xl text-white">
            <FileText size={28} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Complete Your Order
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              Review your items and complete your purchase
            </p>
          </div>
        </div>
        <button
          onClick={() => nav.back()}
          className="text-[#1b8b44] font-semibold flex items-center gap-1.5 hover:underline text-sm transition-all"
        >
          <ArrowLeft size={16} strokeWidth={2.5} /> Back to Cart
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden border-gray-200 rounded-xl p-0">
            <div className="bg-[#1b8b44] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5 font-bold text-lg">
                <Building2 size={20} strokeWidth={2.5} /> Shipping Address
              </div>
              <p className="text-green-50 text-sm ml-7 opacity-90">
                Where should we deliver your order?
              </p>
            </div>

            <CardContent className="p-6 space-y-5">
              <div className="bg-[#f4f8fb] border border-blue-100 rounded-lg p-4 flex gap-3 items-start">
                <div className="bg-blue-100 text-blue-600 p-1.5 rounded-full mt-0.5">
                  <Info size={16} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-blue-900 font-semibold text-sm">
                    Delivery Information
                  </h4>
                  <p className="text-blue-600 text-xs mt-0.5">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label className="text-gray-700 font-semibold text-sm">
                    City <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Building2
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      ref={cityRef}
                      className="pl-10 h-11 border-gray-300 focus-visible:ring-[#1b8b44] rounded-lg"
                      placeholder="e.g. Cairo, Alexandria, Giza"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-gray-700 font-semibold text-sm">
                    Postal Code <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Hash
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      ref={postalCodeRef}
                      className="pl-10 h-11 border-gray-300 focus-visible:ring-[#1b8b44] rounded-lg"
                      placeholder="e.g. 12345"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-gray-700 font-semibold text-sm">
                  Street Address <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    ref={streetRef}
                    className="pl-10 h-11 border-gray-300 focus-visible:ring-[#1b8b44] rounded-lg"
                    placeholder="Street name, building number, floor, apartment..."
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-gray-700 font-semibold text-sm">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <div className="relative flex items-center">
                  <Phone
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    ref={phoneRef}
                    className="pl-10 pr-35 h-11 border-gray-300 focus-visible:ring-[#1b8b44] rounded-lg w-full"
                    placeholder="01xxxxxxxxx"
                  />
                  <span className="absolute right-3 text-[11px] text-gray-400 font-medium hidden sm:block">
                    Egyptian numbers only
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-gray-200 rounded-xl p-0">
            <div className="bg-[#1b8b44] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5 font-bold text-lg">
                <CreditCard size={20} strokeWidth={2.5} /> Payment Method
              </div>
              <p className="text-green-50 text-sm ml-7 opacity-90">
                Choose how you'd like to pay
              </p>
            </div>

            <CardContent className="p-6 space-y-4">
              <div
                onClick={() => setPaymentMethod("cod")}
                className={`cursor-pointer border rounded-xl p-4 flex items-center justify-between transition-all ${
                  paymentMethod === "cod"
                    ? "border-[#1b8b44] bg-[#f4fbf6]"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2.5 rounded-lg ${
                      paymentMethod === "cod"
                        ? "bg-[#1b8b44] text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Banknote size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4
                      className={`font-bold text-sm ${
                        paymentMethod === "cod"
                          ? "text-gray-900"
                          : "text-gray-700"
                      }`}
                    >
                      Cash on Delivery
                    </h4>
                    <p className="text-gray-500 text-xs mt-0.5">
                      Pay when your order arrives at your doorstep
                    </p>
                  </div>
                </div>
                {paymentMethod === "cod" ? (
                  <CheckCircle2
                    className="text-[#1b8b44]"
                    size={22}
                    fill="#1b8b44"
                    stroke="white"
                  />
                ) : (
                  <Circle className="text-gray-200" size={22} strokeWidth={2} />
                )}
              </div>

              <div
                onClick={() => setPaymentMethod("online")}
                className={`cursor-pointer border rounded-xl p-4 flex items-center justify-between transition-all ${
                  paymentMethod === "online"
                    ? "border-[#1b8b44] bg-[#f4fbf6]"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2.5 rounded-lg ${
                      paymentMethod === "online"
                        ? "bg-[#1b8b44] text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <CreditCard size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4
                      className={`font-bold text-sm ${
                        paymentMethod === "online"
                          ? "text-gray-900"
                          : "text-gray-700"
                      }`}
                    >
                      Pay Online
                    </h4>
                    <p className="text-gray-500 text-xs mt-0.5">
                      Secure payment with Credit/Debit Card via Stripe
                    </p>
                    <div className="flex gap-1.5 mt-2">
                      <div className="w-8 h-5 bg-[#1434CB] rounded flex items-center justify-center text-[7px] text-white font-bold italic">
                        VISA
                      </div>
                      <div className="w-8 h-5 bg-[#EB001B] rounded flex items-center justify-center text-[7px] text-white font-bold relative overflow-hidden">
                        <div className="w-3 h-3 bg-[#F79E1B] rounded-full absolute -right-1 opacity-80 mix-blend-screen"></div>
                        <div className="w-3 h-3 bg-[#EB001B] rounded-full absolute -left-1"></div>
                      </div>
                      <div className="w-8 h-5 bg-[#006FCF] rounded flex items-center justify-center text-[7px] text-white font-bold">
                        AMEX
                      </div>
                    </div>
                  </div>
                </div>
                {paymentMethod === "online" ? (
                  <CheckCircle2
                    className="text-[#1b8b44]"
                    size={22}
                    fill="#1b8b44"
                    stroke="white"
                  />
                ) : (
                  <Circle className="text-gray-200" size={22} strokeWidth={2} />
                )}
              </div>

              <div className="bg-[#eefcf2] border border-[#d3f4de] rounded-lg p-3.5 flex items-center gap-3 mt-2">
                <ShieldCheck
                  className="text-[#1b8b44]"
                  size={18}
                  strokeWidth={2.5}
                />
                <div>
                  <h5 className="text-[#146c33] text-xs font-bold">
                    Secure & Encrypted
                  </h5>
                  <p className="text-[#146c33] text-[11px] mt-0.5">
                    Your payment info is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="overflow-hidden border-gray-200 sticky top-6 rounded-xl p-0">
            <div className="bg-[#1b8b44] px-5 py-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2 font-bold text-lg">
                <Lock size={18} strokeWidth={2.5} /> Order Summary
              </div>
              <span className="text-green-50 text-sm opacity-90">
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </span>
            </div>

            <CardContent className="p-5">
              <div className="max-h-64 overflow-y-auto pr-2 mb-5 space-y-3 custom-scrollbar">
                {cartItems && cartItems.length > 0 ? (
                  cartItems.map((item: any) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-3 py-2 border-b border-gray-100 bg-gray-50/50 rounded-xl p-3"
                    >
                      <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden">
                        {item.product?.imageCover ? (
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="text-gray-400" size={24} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4
                          className="text-[13px] font-bold text-gray-900 leading-tight line-clamp-1"
                          title={item.product?.title}
                        >
                          {item.product?.title || "Product Name"}
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-1">
                          {item.count} × {item.price?.toLocaleString()} EGP
                        </p>
                      </div>
                      <div className="font-bold text-gray-900 text-sm">
                        {(item.price * item.count).toLocaleString()}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-sm text-gray-500 py-4">
                    Your cart is empty
                  </div>
                )}
              </div>

              <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    {(totalCartPrice || 0).toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex justify-between text-gray-500 items-center">
                  <span className="flex items-center gap-1.5">
                    <Truck size={14} className="text-gray-400" /> Shipping
                  </span>
                  <span className="font-bold text-[#1b8b44]">100 Egp</span>
                </div>
                <div className="flex justify-between text-gray-500 items-center">
                  <span className="flex items-center gap-1.5">
                    <Receipt size={14} className="text-gray-400" /> Tax
                  </span>
                  <span className="font-bold text-[#1b8b44]">20 Egp</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-6">
                <span className="font-bold text-gray-900 text-lg">Total</span>
                <span className="font-bold text-[#1b8b44] text-2xl tracking-tight">
                  {finalTotal.toLocaleString()}{" "}
                  <span className="text-xs font-semibold text-gray-500 ml-0.5">
                    EGP
                  </span>
                </span>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={!cartItems || cartItems.length === 0}
                className="w-full bg-[#1b8b44] hover:bg-[#167538] text-white font-bold py-6 text-[15px] rounded-xl shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Lock size={16} className="mr-2" strokeWidth={2.5} /> Place
                Order
              </Button>

              <div className="flex justify-center items-center gap-3 mt-6 text-[10px] text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} className="text-[#1b8b44]" /> Secure
                </span>
                <span className="text-gray-200">|</span>
                <span className="flex items-center gap-1">
                  <Truck size={12} className="text-blue-500" /> Fast Delivery
                </span>
                <span className="text-gray-200">|</span>
                <span className="flex items-center gap-1">
                  <RotateCcw size={12} className="text-orange-500" /> Easy
                  Returns
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
