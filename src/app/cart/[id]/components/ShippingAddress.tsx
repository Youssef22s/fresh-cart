import { RefObject } from "react";
import { Building2, Info, Hash, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShippingAddressProps {
  cityRef: RefObject<HTMLInputElement | null>;
  postalCodeRef: RefObject<HTMLInputElement | null>;
  streetRef: RefObject<HTMLInputElement | null>;
  phoneRef: RefObject<HTMLInputElement | null>;
}

export default function ShippingAddress({
  cityRef,
  postalCodeRef,
  streetRef,
  phoneRef,
}: ShippingAddressProps) {
  return (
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
  );
}