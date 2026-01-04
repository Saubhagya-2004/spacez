"use client";
import React from "react";
export default function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  if (!message) return null;

  return (
    <div className="fixed top-5 right-5 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex gap-3 z-50">
      <span>{message}</span>
      <button onClick={onClose} className="font-bold">
        ×
      </button>
    </div>
  );
}
