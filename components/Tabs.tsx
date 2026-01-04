"use client";
import React, { useState, useEffect } from "react";

export default function Tabs({
  onClick,
}: {
  onClick: (msg: string) => void;
}) {
  // Initialize with null to avoid hydration mismatch
  const [activeTab, setActiveTab] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    // Initialize active tab on client side only
    setActiveTab(0);
  }, []);
  
  const handleTabClick = (index: number) => {
    setActiveTab(index);
    const tabNames = ["Coupons", "Giftcards", "Payment Offers"];
    onClick(`${tabNames[index]} tab clicked`);
  };

  const getActiveColor = (index: number) => {
    switch(index) {
      case 0: return "text-[#C5703F] border-[#C5703F]";
      case 1: return "text-purple-600 border-purple-600";
      case 2: return "text-green-600 border-green-600";
      default: return "text-[#C5703F] border-[#C5703F]";
    }
  };

  if (!isClient) {
    return (
      <div className="flex gap-6 mt-5 border-b text-sm">
        <div className="pb-2 text-gray-300 animate-pulse">Coupons</div>
        <div className="pb-2 text-gray-300 animate-pulse">Giftcards</div>
        <div className="pb-2 text-gray-300 animate-pulse">Payment Offers</div>
      </div>
    );
  }

  return (
    <div className="flex gap-6 mt-5 border-b text-sm">
      <button
        onClick={() => handleTabClick(0)}
        className={`pb-2 ${
          activeTab === 0
            ? `border-b-2 font-medium ${getActiveColor(0)}`
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Coupons
      </button>
      
      <button
        onClick={() => handleTabClick(1)}
        className={`pb-2 ${
          activeTab === 1
            ? `border-b-2 font-medium ${getActiveColor(1)}`
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Giftcards
      </button>
      
      <button
        onClick={() => handleTabClick(2)}
        className={`pb-2 ${
          activeTab === 2
            ? `border-b-2 font-medium ${getActiveColor(2)}`
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Payment Offers
      </button>
    </div>
  );
}