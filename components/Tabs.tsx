"use client";
import React, { useState, useCallback } from "react";

export type TabType = {
  id: number;
  name: string;
  content?: React.ReactNode;
};

interface TabsProps {
  tabs?: TabType[];
  defaultActiveIndex?: number;
  onChange?: (index: number) => void;
  onClick?: (msg: string) => void;
  variant?: "primary" | "secondary";
  className?: string;
  showContent?: boolean;
  contentClassName?: string;
}

export default function Tabs({
  tabs = [
    { id: 0, name: "Coupons" },
    { id: 1, name: "Giftcards" },
    { id: 2, name: "Payment Offers" },
  ],
  defaultActiveIndex = 0,
  onChange,
  onClick,
  variant = "primary",
  className = "",
  showContent = false,
  contentClassName = "",
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveIndex);

  const handleTabClick = useCallback((index: number) => {
    setActiveTab(index);
    const tabNames = ["Coupons", "Giftcards", "Payment Offers"];
    
    // Call onClick callback if provided
    if (onClick) {
      onClick(`${tabNames[index]} tab clicked`);
    }
    
    // Call onChange callback if provided
    if (onChange) {
      onChange(index);
    }
  }, [onClick, onChange]);

  const getActiveColor = (index: number) => {
    const baseClasses = "border-b-2 font-medium";
    
    switch(index) {
      case 0: return `${baseClasses} text-[#C5703F] border-[#C5703F]`;
      case 1: return `${baseClasses} text-purple-600 border-purple-600`;
      case 2: return `${baseClasses} text-green-600 border-green-600`;
      default: return `${baseClasses} text-[#C5703F] border-[#C5703F]`;
    }
  };

  const getVariantClasses = () => {
    switch(variant) {
      case "secondary":
        return "gap-4 p-1 bg-gray-100 rounded-lg";
      default:
        return "gap-6 border-b";
    }
  };

  const getTabButtonClasses = (isActive: boolean, index: number) => {
    const baseClasses = "transition-all duration-200";
    
    if (variant === "secondary") {
      return `${baseClasses} px-4 py-2 rounded-md ${
        isActive 
          ? `bg-white shadow-sm ${getActiveColor(index).replace('border-b-2', '')}`
          : "text-gray-600 hover:text-gray-900"
      }`;
    }
    
    // Primary variant (default)
    return `${baseClasses} pb-2 ${
      isActive
        ? getActiveColor(index)
        : "text-gray-500 hover:text-gray-700"
    }`;
  };

  const renderTabContent = () => {
    const activeTabData = tabs.find(tab => tab.id === activeTab);
    
    if (!showContent || !activeTabData?.content) return null;
    
    return (
      <div className={`mt-4 p-4 ${contentClassName}`}>
        {activeTabData.content}
      </div>
    );
  };

  return (
    <div className={className}>
      <div className={`flex ${getVariantClasses()}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={getTabButtonClasses(activeTab === tab.id, tab.id)}
            aria-selected={activeTab === tab.id}
            role="tab"
          >
            {tab.name}
          </button>
        ))}
      </div>
      {renderTabContent()}
    </div>
  );
}