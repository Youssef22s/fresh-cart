import {
    CreditCard,
    Banknote,
    CheckCircle2,
    Circle,
    ShieldCheck,
  } from "lucide-react";
  import { Card, CardContent } from "@/components/ui/card";
  
  interface PaymentMethodProps {
    paymentMethod: "cod" | "online";
    setPaymentMethod: (method: "cod" | "online") => void;
  }
  
  export default function PaymentMethodSelection({
    paymentMethod,
    setPaymentMethod,
  }: PaymentMethodProps) {
    return (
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
                    paymentMethod === "cod" ? "text-gray-900" : "text-gray-700"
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
                    paymentMethod === "online" ? "text-gray-900" : "text-gray-700"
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
    );
  }