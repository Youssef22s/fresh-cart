import {
  ShoppingCart,
  Trash2,
  Truck,
  Lock,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import CartItemCard from "./CartItemCard";
import { getUserCart } from "@/api/services/routes.services";
import { CartResponse } from "@/api/types";
import ClearCartButton from "./ClearCartButton";

export default async function ShoppingCartPage() {
  const userCart = await getUserCart();
  (userCart as CartResponse).totalCartPrice;

  
  
  return (
    <div className="min-h-screen bg-[#F8F9FA] p-4 md:p-8 font-sans text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-slate-500">
          Home /{" "}
          <span className="font-medium text-slate-900">Shopping Cart</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C8E47] text-white">
              <ShoppingCart size={24} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-extrabold text-[#2D3748]">
              Shopping Cart
            </h1>
          </div>
          <p className="text-slate-500 mt-2">
            You have{" "}
            <span className="font-semibold text-[#1C8E47]">{(userCart as CartResponse).products.length} item</span> in your
            cart
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column - Cart Items */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Cart Item Card */}

            {(userCart as CartResponse).products.map((product) => (
              <CartItemCard key={product._id} product={product} />
            ))}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between mt-2 px-2">
              <button className="flex items-center gap-2 text-sm font-medium text-[#1C8E47] hover:underline">
                <ArrowLeft size={16} /> Continue Shopping
              </button>
              {/* <button className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-600">
                <Trash2 size={16} /> Clear all items
              </button> */}
              <ClearCartButton/>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-4">
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden sticky p-0 top-8">
              {/* Green Header */}
              <div className="bg-[#1C8E47] p-4 text-white">
                <div className="flex items-center gap-2">
                  <Lock
                    size={18}
                    fill="currentColor"
                    className="text-green-800"
                  />
                  <Lock size={18} className="absolute text-white" />
                  <h2 className="text-lg font-bold">Order Summary</h2>
                </div>
                <p className="mt-1 text-sm text-green-100">
                  {(userCart as CartResponse).products.length} item in your cart
                </p>
              </div>

              <CardContent className="p-5">

                {/* Total Line */}
                <div className="flex justify-between items-end mb-6 border p-6 rounded-lg">
                  <span className="text-base font-bold text-slate-900">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-slate-900">
                    {(userCart as CartResponse).totalCartPrice}{" "}
                    <span className="text-sm font-bold text-slate-400">
                      EGP
                    </span>
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">

                  <Button className="w-full h-12  bg-[#1C8E47] hover:bg-green-700 text-white rounded-xl font-bold text-base shadow-md">
                    <Lock size={16} className="mr-2" /> Secure Checkout
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 flex items-center justify-center gap-6 text-xs font-medium text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-[#1C8E47]" /> Secure
                    Payment
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck size={16} className="text-blue-500" /> Fast Delivery
                  </div>
                </div>

                {/* Secondary Continue Shopping */}
                <div className="mt-6 flex justify-center">
                  <button className="flex items-center gap-2 text-sm font-medium text-[#1C8E47] hover:underline">
                    <ArrowLeft size={16} /> Continue Shopping
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
