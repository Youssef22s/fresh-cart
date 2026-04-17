import { Lock, Package, Truck, Receipt, RotateCcw, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface OrderSummaryProps {
  cartItems: any[];
  itemsCount: number;
  totalCartPrice: number;
  shippingPrice: number;
  taxes: number;
  finalTotal: number;
  onPlaceOrder: () => void;
}

export default function OrderSummary({
  cartItems,
  itemsCount,
  totalCartPrice,
  shippingPrice,
  taxes,
  finalTotal,
  onPlaceOrder,
}: OrderSummaryProps) {
  const isCartEmpty = !cartItems || cartItems.length === 0;

  return (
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
          {!isCartEmpty ? (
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
            <span className="font-bold text-[#1b8b44]">
              {shippingPrice} Egp
            </span>
          </div>
          <div className="flex justify-between text-gray-500 items-center">
            <span className="flex items-center gap-1.5">
              <Receipt size={14} className="text-gray-400" /> Tax
            </span>
            <span className="font-bold text-[#1b8b44]">{taxes} Egp</span>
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
          onClick={onPlaceOrder}
          disabled={isCartEmpty}
          className="w-full bg-[#1b8b44] hover:bg-[#167538] text-white font-bold py-6 text-[15px] rounded-xl shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Lock size={16} className="mr-2" strokeWidth={2.5} /> Place Order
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
            <RotateCcw size={12} className="text-orange-500" /> Easy Returns
          </span>
        </div>
      </CardContent>
    </Card>
  );
}