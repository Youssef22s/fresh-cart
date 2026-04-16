import { Package, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Order } from "./Order.types";
import { OrderCard } from "./OrderCard";
import { getUserOrders } from "../cart/cartActions";
import { useCart } from "../_context/cartContext";

export default async function OrdersPage() {
  const orders = await getUserOrders();

  // console.log("all orders orders page", orders);

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center text-sm text-gray-500 mb-6 gap-2">
          <span className="hover:text-slate-800 cursor-pointer transition-colors">
            Home
          </span>
          <span>/</span>
          <span className="text-slate-800 font-medium">My Orders</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-[#4ade80] rounded-2xl flex items-center justify-center text-white shadow-sm">
              <Package className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-1">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm">
                Track and manage your {orders?.length} orders
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            className="text-green-600 hover:text-green-700 hover:bg-green-50 self-start md:self-auto font-medium"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </div>

        <div className="space-y-6">
          {orders
            ?.slice()
            .reverse()
            .map((order: Order) => (
              <OrderCard key={order._id} order={order} />
            ))}
        </div>
      </div>
    </div>
  );
}
