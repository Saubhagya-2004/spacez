"use client";
import React from "react";
export default function Tabs({
  onClick,
}: {
  onClick: (msg: string) => void;
}) {
  const tabs = ["Coupons", "Giftcards", "Payment Offers"];

  return (
    <div className="flex gap-6 mt-5 border-b text-sm">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          onClick={() => onClick(`${tab} tab clicked`)}
          className={`pb-2 ${
            index === 0
              ? "border-b-2 border-[#C5703F] font-medium"
              : "text-gray-500"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
