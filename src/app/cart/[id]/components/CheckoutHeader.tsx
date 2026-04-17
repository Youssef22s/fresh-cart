import { ArrowLeft, FileText } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CheckoutHeader() {
  const nav = useRouter();

  return (
    <>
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
    </>
  );
}