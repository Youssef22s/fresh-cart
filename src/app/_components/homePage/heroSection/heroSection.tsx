"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";

import image1 from "@/images/heroImage1.png";
import image2 from "@/images/heroImage2.jpg";
import image3 from "@/images/heroImage3.png";

const slides = [
  {
    id: 1,
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
    image: image1.src,
    cta1: "Shop Now",
    cta2: "View Deals",
  },
  {
    id: 2,
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to you table",
    image: image2.src,
    cta1: "Shop now",
    cta2: "Learn More",
  },
  {
    id: 3,
    title: "Fast & Free Delivery",
    subtitle: "Quality you can trust, prices you'll love",
    image: image3.src,
    cta1: "Order now",
    cta2: "Delivery info",
  },
];

const cards = [
  {
    id: 1,
    icon: <Truck size={22} strokeWidth={2} />,
    title: "Free Shipping",
    subtitle: "On orders over 500 EGP",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
  },
  {
    id: 2,
    icon: <ShieldCheck size={22} strokeWidth={2} />,
    title: "Secure Payment",
    subtitle: "100% secure transactions",
    bgColor: "bg-emerald-50",
    textColor: "text-[#0eba5d]",
  },
  {
    id: 3,
    icon: <RotateCcw size={22} strokeWidth={2} />,
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    title: "Easy Returns",
    subtitle: "14-day return policy",
  },
  {
    id: 4,
    icon: <Headphones size={22} strokeWidth={2} />,
    title: " 24/7 Support",
    subtitle: "Dedicated support team",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [currentSlide]);
  return (
    <div className="w-full flex flex-col font-sans bg-[#f8fafc]">
      <div className="relative w-full h-100 bg-[#0eba5d] overflow-hidden group">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat mix-blend-overlay opacity-40"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />

            <div className="relative z-20 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
              <div className="max-w-xl transition-all duration-700 transform translate-y-0">
                <h1 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.15] tracking-tight mb-4 drop-shadow-sm">
                  {slide.title}
                </h1>
                <p className="text-white/90 text-lg md:text-[17px] mb-8 font-medium drop-shadow-sm">
                  {slide.subtitle}
                </p>
                <div className="flex items-center gap-4">
                  <Button className="bg-white text-[#0eba5d] hover:bg-gray-50 text-[15px] font-bold px-8 py-6 rounded-lg shadow-sm transition-all hover:scale-105 cursor-pointer">
                    {slide.cta1}
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-transparent border-2 border-white/80 text-white hover:bg-white/10 hover:text-white text-[15px] font-bold px-8 py-6 rounded-lg transition-all hover:scale-105 cursor-pointer"
                  >
                    {slide.cta2}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0eba5d] shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 duration-300 cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0eba5d] shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 duration-300 cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight size={24} strokeWidth={2.5} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/60 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => (
            <Card key={card.id} className="flex-row items-center gap-4 px-5 border-none shadow-none hover:shadow-md duration-400 bg-white transition-shadow">
              <div
                className={`w-12 h-12 rounded-full ${card.bgColor} ${card.textColor} flex items-center justify-center shrink-0`}
              >
                {card.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-[#1e293b]">
                  {card.title}
                </span>
                <span className="text-[13px] text-gray-500">
                  {card.subtitle}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
