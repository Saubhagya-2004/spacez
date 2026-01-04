"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

export default function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // Show toast after component mounts (client-side only)
    setIsVisible(true);
    
    const interval = setInterval(() => {
      setProgress(prev => Math.max(0, prev - 0.333)); // 100% over 3 seconds
    }, 10);

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 1000);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  // Don't render anything on server
  if (!message || typeof window === 'undefined') {
    return null;
  }

  return (
    <div className={`fixed top-6 right-6 z-[1000] transition-all duration-300 ${
      isVisible 
        ? "opacity-100 translate-x-0" 
        : "opacity-0 translate-x-full"
    }`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden min-w-[300px] max-w-[400px]">
        
        {/* Progress bar */}
        <div className="h-1 w-full bg-gray-100 dark:bg-gray-700">
          <div 
            className="h-full bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Content */}
        <div className="p-4 flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-gray-800 dark:text-gray-200 font-medium">{message}</p>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">✓ Action completed</p>
          </div>
          
          <button
            onClick={handleClose}
            className="flex-shrink-0 w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}