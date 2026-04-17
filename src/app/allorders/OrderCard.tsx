"use client";

import { useState } from "react";
import {
  Package,
  Clock,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  Eye,
  ReceiptText,
  Phone,
  Banknote,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Order } from "./Order.types";

interface OrderCardProps {
  order: Order;
  defaultExpanded?: boolean;
}

export const OrderCard = ({ order }: OrderCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  console.log(order);
  
  const itemsCount =
    order.cartItems?.reduce((acc, item) => acc + item.count, 0) || 0;

  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-EG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const orderStatus = order.isDelivered ? "Delivered" : "Processing";
  const paymentStatus = order.isPaid ? "Paid" : "Not Paid";

  const subtotal = order.totalOrderPrice - order.shippingPrice - order.taxPrice;

  const firstItemImage = order.cartItems?.[0]?.product?.imageCover;

  return (
    <Card className="mb-6 rounded-2xl border-gray-100 shadow-sm overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="relative h-28 w-28 shrink-0">
            <div className="h-full w-full bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 overflow-hidden">
              {firstItemImage ? (
                <img
                  src={firstItemImage}
                  alt="Order Thumbnail"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="h-10 w-10 text-gray-400" />
              )}
            </div>

            {itemsCount > 1 && (
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white shadow-sm z-10">
                +{itemsCount - 1}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <Badge
                  variant="secondary"
                  className={`border-none font-medium mb-3 ${
                    order.isDelivered
                      ? "bg-green-100 text-green-600 hover:bg-green-100"
                      : "bg-orange-100 text-orange-600 hover:bg-orange-100"
                  }`}
                >
                  <Clock className="w-3 h-3 mr-1.5" /> {orderStatus}
                </Badge>
                <Badge
                  variant="secondary"
                  className={`border-none font-medium ms-2 mb-3 ${
                    order.isPaid
                      ? "bg-green-100 text-green-600 hover:bg-green-100"
                      : "bg-red-100 text-red-600 hover:bg-red-100"
                  }`}
                >
                  <Clock className="w-3 h-3 mr-1.5" /> {paymentStatus}
                </Badge>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-400 font-medium">#</span>
                  <h3 className="text-xl font-bold text-slate-800">
                    {order.id}
                  </h3>
                </div>
                <div className="flex items-center text-sm text-gray-500 gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {formattedDate}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span className="flex items-center gap-1">
                    <Package className="w-4 h-4" /> {itemsCount}{" "}
                    {itemsCount === 1 ? "item" : "items"}
                  </span>
                </div>
              </div>

              <div className="h-8 w-8 rounded-lg border border-gray-200 text-slate-600 bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
                {order.paymentMethodType === "cash" ? (
                  <Banknote className="h-4 w-4" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
              </div>
            </div>

            <div className="flex items-end justify-between pt-4 mt-4 md:mt-0">
              <div className="text-2xl font-bold text-slate-800">
                {order.totalOrderPrice.toLocaleString()}{" "}
                <span className="text-sm font-medium text-gray-400">EGP</span>
              </div>

              {isExpanded ? (
                <Button
                  onClick={() => setIsExpanded(false)}
                  className="bg-[#4ade80] hover:bg-green-500 text-white rounded-md px-6 transition-colors"
                >
                  Hide <ChevronUp className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={() => setIsExpanded(true)}
                  variant="secondary"
                  className="bg-gray-100 hover:bg-gray-200 text-slate-800 rounded-md px-6 transition-colors"
                >
                  Details <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-6 pt-6 border-t border-gray-100 border-dashed animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-4 px-2">
              <ReceiptText className="w-4 h-4 text-green-500" />
              Order Items
            </div>

            <div className="space-y-4 mb-8">
              {order.cartItems?.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white"
                >
                  <div className="flex items-center gap-4 w-3/4">
                    <div className="h-14 w-14 shrink-0 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100 overflow-hidden">
                      {item.product.imageCover ? (
                        <img
                          src={item.product.imageCover}
                          alt={item.product.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="h-6 w-6 text-gray-400" />
                      )}
                    </div>
                    <div className="pr-4">
                      <h4
                        className="text-sm font-medium text-slate-800 line-clamp-2"
                        title={item.product.title}
                      >
                        {item.product.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {item.count} × {item.price.toLocaleString()} EGP
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-base font-bold text-slate-800">
                      {(item.price * item.count).toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-400 font-medium ml-1">
                      EGP
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-4">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  Customer Details
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="font-medium text-slate-800">
                    Name: {order.user.name}
                  </p>
                  <p>Email: {order.user.email}</p>
                  <p className="flex items-center gap-2 pt-2 text-gray-500">
                    <Phone className="w-3.5 h-3.5" /> {order.user.phone}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#fff8e7]/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-4">
                  <Clock className="w-4 h-4 text-orange-500" />
                  Order Summary
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{subtotal.toLocaleString()} EGP</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>{order.taxPrice.toLocaleString()} EGP</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>
                      {order.shippingPrice === 0
                        ? "Free"
                        : `${order.shippingPrice} EGP`}
                    </span>
                  </div>
                  <Separator className="my-2 bg-gray-200/50" />
                  <div className="flex justify-between text-base font-bold text-slate-800">
                    <span>Total</span>
                    <span>{order.totalOrderPrice.toLocaleString()} EGP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
