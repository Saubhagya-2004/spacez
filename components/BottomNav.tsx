"use client";
import React, { useState } from "react";
import { IoSearchOutline, IoPersonCircleSharp } from "react-icons/io5";
import { BiSolidOffer } from "react-icons/bi";
import { FaCompass, FaHeart } from "react-icons/fa";
import { MdOutlineDashboard } from "react-icons/md";

export default function BottomNav({
  onClick,
}: {
  onClick: (msg: string) => void;
}) {
  const [activeItem, setActiveItem] = useState("Explore");

  const navItems = [
    {
      id: "Explore",
      icon: <FaCompass />,
      label: "Explore",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      id: "Offers",
      icon: <BiSolidOffer />,
      label: "Offers",
      color: "text-[#C5703F]",
      bgColor: "bg-orange-50",
      badge: true,
      badgeCount: 5,
    },
    {
      id: "Search",
      icon: <IoSearchOutline />,
      label: "Search",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      id: "Wishlist",
      icon: <FaHeart />,
      label: "Wishlist",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
      badge: true,
      badgeCount: 3,
    },
    {
      id: "Profile",
      icon: <IoPersonCircleSharp />,
      label: "Profile",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  const handleClick = (item: string) => {
    setActiveItem(item);
    onClick(`${item} clicked`);
  };

  return (
    <>
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl py-2 px-1 md:hidden z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className="relative flex flex-col items-center justify-center w-16 h-16 group"
            >
              {/* Background Animation */}
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                  activeItem === item.id
                    ? `${item.bgColor} scale-110`
                    : "scale-100"
                } group-hover:scale-110`}
              />

              {/* Icon Container */}
              <div
                className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  activeItem === item.id
                    ? `${item.color} scale-125`
                    : "text-gray-400"
                } group-hover:scale-125`}
              >
                <div className="text-2xl transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                
                {/* Active Indicator */}
                {activeItem === item.id && (
                  <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                )}

                {/* Badge for Offers and Wishlist */}
                {item.badge && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white text-xs flex items-center justify-center font-bold animate-bounce">
                    {item.badgeCount}
                  </div>
                )}
              </div>

              {/* Label */}
              <span
                className={`mt-1 text-[10px] font-medium transition-all duration-300 ${
                  activeItem === item.id
                    ? `${item.color} font-bold scale-110`
                    : "text-gray-500"
                }`}
              >
                {item.label}
              </span>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-b from-current to-transparent" />
            </button>
          ))}
        </div>

        {/* Center Decorative Line */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[#C5703F] to-transparent rounded-b-full opacity-30" />
      </nav>

      {/* Floating Action Button for Special Action */}
      <button
        onClick={() => onClick("Quick Booking clicked")}
        className="fixed bottom-20 right-4 md:hidden z-40 w-14 h-14 rounded-full bg-gradient-to-r from-[#C5703F] to-orange-500 shadow-lg flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 animate-pulse"
        aria-label="Quick Booking"
      >
        <MdOutlineDashboard size={24} />
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-green-500 text-white text-xs flex items-center justify-center font-bold animate-ping">
          !
        </div>
      </button>

      {/* Safety Spacing for Content Above Bottom Nav */}
      <div className="pb-20 md:hidden" />

      {/* Styles for Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}