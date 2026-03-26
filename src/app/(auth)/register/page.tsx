
import { Star, Truck, ShieldCheck } from "lucide-react";
import { RegisterForm } from "../register/RegisterForm";

export default function registerPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12 font-sans">
      <div className=" w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left Column: Marketing Content */}
        <div className="flex flex-col items-center content-center space-y-10">
          <div>
            <h1 className="text-4xl md:text-5xl text-center lg:text-start font-bold text-slate-800  mb-4">
              Welcome to <span className="text-green-600">FreshCart</span>
            </h1>
            <p className="text-lg text-center lg:text-start text-gray-600 leading-relaxed max-w-md">
              Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
            </p>
          </div>

          <div className="space-y-8">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0">
                <Star className="w-6 h-6 text-green-600" fill="currentColor" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Premium Quality</h3>
                <p className="text-gray-600">Premium quality products sourced from trusted suppliers.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6 text-green-600" fill="currentColor" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Fast Delivery</h3>
                <p className="text-gray-600">Same-day delivery available in most areas</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-green-600" fill="currentColor" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Secure Shopping</h3>
                <p className="text-gray-600">Your data and payments are completely secure</p>
              </div>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="mt-4 border border-gray-100 rounded-xl p-6 shadow-sm max-w-md">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden shrink-0">
                {/* Note: In a real app, replace the src with a proper image path */}
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4" 
                  alt="Sarah Johnson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Sarah Johnson</h4>
                <div className="flex text-[#facc15] mt-1 gap-0.5">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
            <p className="text-gray-600 italic text-sm leading-relaxed">
              "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="flex justify-center lg:justify-end">
          <RegisterForm />
        </div>
        
      </div>
    </div>
  );
}