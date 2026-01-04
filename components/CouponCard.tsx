"use client";
import React from "react";
interface Props {
  title: string;
  amount: string;
  onAction: (msg: string) => void;
}

export default function CouponCard({ title, amount, onAction }: Props) {
  return (
    <div className="flex bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="bg-[#C5703F] text-white px-4 py-6 font-bold flex items-center">
        {amount}
      </div>

      <div className="p-4 flex-1">
        <div className="flex justify-between items-center">
          <h4 className="font-semibold">{title}</h4>

          <button
            onClick={() => onAction(`${title} coupon copied successfully`)}
            className="text-[#C5703F] text-sm"
          >
            Copy
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          15% off when you book for 5 days or more and 20% off when you book for
          30 days or more.
        </p>

        <button
          onClick={() => onAction(`Read more clicked for ${title}`)}
          className="text-xs text-[#C5703F] mt-2"
        >
          Read more
        </button>
      </div>
    </div>
  );
}
