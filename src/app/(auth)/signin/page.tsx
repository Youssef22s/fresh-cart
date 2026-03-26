
import { Truck, ShieldCheck, Clock } from "lucide-react";
import { SignInForm } from "./SignInForm";
import Image from "@/images/signInImage.png";

export default function signInPage() {
  return (
    <div className="min-h-screen  flex items-center justify-center p-4 md:p-8 lg:p-12 font-sans">
      <div className="max-w-7xl w-full grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-20 items-center">
        
        {/* Left Column: Image & Marketing Copy */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-8 w-full max-w-xl mx-auto xl:mx-0">
          
          {/* Hero Illustration Container */}
          <div className="w-full h-96 bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex justify-center items-center  relative">
            {/* Note: Replace this img src with your actual shopping cart illustration */}
            <img 
              src={Image.src} 
              alt="Fresh Groceries in Cart" 
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Copy & Features */}
          <div className="text-center space-y-4 px-4">
            <h1 className="text-3xl font-bold text-slate-800 leading-tight">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h1>
            <p className="text-gray-500 text-base max-w-md mx-auto">
              Join thousands of happy customers who trust FreshCart for their daily grocery needs
            </p>
          </div>

          {/* Feature Flex Row */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Truck className="w-4 h-4 text-[#1ea952]" />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#1ea952]" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Clock className="w-4 h-4 text-[#1ea952]" />
              <span>24/7 Support</span>
            </div>
          </div>
          
        </div>

        {/* Right Column: Interactive Form */}
        <div className="flex justify-center xl:justify-start w-full">
          <SignInForm />
        </div>
        
      </div>
    </div>
  );
}