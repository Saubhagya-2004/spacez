"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import Tabs from "@/components/Tabs";
import CouponCard from "@/components/CouponCard";
import BottomNav from "@/components/BottomNav";
import Toast from "@/components/Toast";
import { FaLock, FaUnlock, FaGift, FaCreditCard, FaCalendarAlt, FaStar, FaPercent, FaTag, FaWallet } from "react-icons/fa";
import { FiCopy, FiShare2, FiClock } from "react-icons/fi";
import { MdLocalOffer, MdPayment, MdCardGiftcard } from "react-icons/md";

export default function OffersPage() {
  const [toast, setToast] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("sitewide");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleSignIn = () => {
    setIsLoggedIn(true);
    showToast("Welcome back! Unlocked exclusive offers");
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(`Copied ${code} to clipboard`);
  };

  // Sitewide Offers Data
  const sitewideOffers = [
    {
      id: 1,
      title: "LONGSTAY",
      code: "STAYLONG",
      description: "Book for 5 days or more and get 50% off when you book for 30 days or more.",
      discount: "₹1500 OFF",
      icon: <FaCalendarAlt className="text-blue-500" />,
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      expiry: "31 Dec 2024",
      terms: "Min. booking of ₹5000",
    },
    {
      id: 2,
      title: "EARLYBIRD",
      code: "EARLYBOOK",
      description: "Book 30 days in advance and get exclusive early bird discounts.",
      discount: "₹3000 OFF",
      icon: <FaStar className="text-amber-500" />,
      color: "from-amber-400 to-amber-600",
      bgColor: "bg-amber-50",
      expiry: "15 Jan 2025",
      terms: "Non-refundable bookings",
    },
    {
      id: 3,
      title: "RUSHDEAL",
      code: "RUSH24",
      description: "Last minute bookings at amazing prices. Limited time offer.",
      discount: "FLAT 10% OFF",
      icon: <FaTag className="text-red-500" />,
      color: "from-red-400 to-red-600",
      bgColor: "bg-red-50",
      expiry: "Today Only",
      terms: "Valid for same-day bookings",
    },
  ];

  // Payment Offers Data
  const paymentOffers = [
    {
      id: 1,
      title: "HDFC BANK",
      code: "HDFC500",
      description: "Get 50% off on booking above ₹2500 with HDFC Bank cards.",
      discount: "50% OFF",
      icon: <FaCreditCard className="text-purple-500" />,
      color: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
      expiry: "Limited Period",
      terms: "Max discount ₹2000",
    },
    {
      id: 2,
      title: "PAYTM WALLET",
      code: "PAYTM100",
      description: "₹100 cashback on payments via PayTM wallet.",
      discount: "₹100 CASHBACK",
      icon: <FaWallet className="text-teal-500" />,
      color: "from-teal-400 to-teal-600",
      bgColor: "bg-teal-50",
      expiry: "31 Dec 2024",
      terms: "Min. transaction ₹1000",
    },
    {
      id: 3,
      title: "UPI SPECIAL",
      code: "UPI200",
      description: "Extra ₹200 off on all UPI payments.",
      discount: "₹200 OFF",
      icon: <MdPayment className="text-green-500" />,
      color: "from-green-400 to-green-600",
      bgColor: "bg-green-50",
      expiry: "20 Dec 2024",
      terms: "First UPI transaction only",
    },
  ];

  // Gift Cards Data
  const giftCards = [
    {
      id: 1,
      brand: "WYNTRA",
      value: "₹1000",
      code: "WYN1000",
      description: "Get this gift voucher on booking above ₹2000",
      icon: <FaGift className="text-pink-500" />,
      color: "from-pink-400 to-pink-600",
      collectable: true,
      collected: false,
    },
    {
      id: 2,
      brand: "HAMLEY'S",
      value: "₹500",
      code: "HAM500",
      description: "Get this gift voucher on booking above ₹1500",
      icon: <FaGift className="text-indigo-500" />,
      color: "from-indigo-400 to-indigo-600",
      collectable: true,
      collected: true,
    },
    {
      id: 3,
      brand: "BONUS PACK",
      value: "₹1000 + ₹300",
      code: "BONUS1300",
      description: "Assured vouchers up to ₹1000 + ₹300 of retail brands",
      icon: <MdCardGiftcard className="text-orange-500" />,
      color: "from-orange-400 to-orange-600",
      collectable: false,
      bonus: true,
    },
  ];

  // Exclusive Offers (Requires Login)
  const exclusiveOffers = [
    {
      id: 1,
      title: "LOYALTY BONUS",
      code: "LOYAL50",
      description: "Exclusive 50% off for loyal customers. Thank you for staying with us!",
      discount: "50% OFF",
      icon: <FaStar className="text-yellow-500" />,
      color: "from-yellow-400 to-yellow-600",
      requiresLogin: true,
    },
    {
      id: 2,
      title: "ANNIVERSARY SPECIAL",
      code: "CELEBRATE",
      description: "Celebrate our anniversary with special discounts on premium stays.",
      discount: "₹5000 OFF",
      icon: <FaGift className="text-red-500" />,
      color: "from-red-400 to-red-600",
      requiresLogin: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Toast Notification */}
      <Toast message={toast} onClose={() => setToast("")} />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#C5703F] to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-2/3">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Exclusive Offers & Rewards
              </h1>
              <p className="text-white/90 text-lg mb-6 max-w-2xl">
                {isLoggedIn 
                  ? "Welcome back! You've unlocked exclusive additional rewards."
                  : "Sign in to unlock exclusive additional rewards and gift cards."}
              </p>
              
              {!isLoggedIn && (
                <button
                  onClick={handleSignIn}
                  className="group bg-white text-[#C5703F] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-3"
                >
                  <FaLock className="group-hover:animate-bounce" />
                  Sign In to Unlock Offers
                </button>
              )}
            </div>
            
            <div className="md:w-1/3 mt-6 md:mt-0 flex justify-center">
              <div className="relative">
                <div className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <FaPercent className="text-6xl text-white/80" />
                </div>
                <div className="absolute -top-2 -right-2 bg-white text-[#C5703F] rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl shadow-lg">
                  50% OFF
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 pb-32">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <MdLocalOffer className="text-[#C5703F]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Offers</p>
                <p className="text-xl font-bold">12</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <FiClock className="text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Expiring Soon</p>
                <p className="text-xl font-bold">3</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <FaGift className="text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Gift Cards</p>
                <p className="text-xl font-bold">5</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <FaCreditCard className="text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Offers</p>
                <p className="text-xl font-bold">7</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-4">
            {["sitewide", "payment", "giftcards", "exclusive"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#C5703F] text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab === "sitewide" && "Sitewide Coupons"}
                {tab === "payment" && "Payment Offers"}
                {tab === "giftcards" && "Gift Cards"}
                {tab === "exclusive" && "Exclusive Offers"}
              </button>
            ))}
          </div>

          {/* Sitewide Coupons Section */}
          {activeTab === "sitewide" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Sitewide Coupons</h2>
                <span className="text-sm text-gray-500">Save more on every booking</span>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sitewideOffers.map((offer) => (
                  <div key={offer.id} className={`rounded-2xl ${offer.bgColor} p-5 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                          {offer.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-gray-800">{offer.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500">Code:</span>
                            <code className="bg-white px-3 py-1 rounded-lg font-mono font-bold text-gray-800">
                              {offer.code}
                            </code>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopyCode(offer.code)}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                        title="Copy code"
                      >
                        <FiCopy className="text-gray-400 hover:text-gray-600" />
                      </button>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{offer.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${offer.color} text-white font-bold text-lg`}>
                          {offer.discount}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Expires</div>
                        <div className="font-semibold text-gray-700">{offer.expiry}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <FiClock />
                        <span>{offer.terms}</span>
                      </div>
                      <button className="flex items-center gap-2 text-[#C5703F] font-semibold hover:gap-3 transition-all">
                        Read more
                        <span>→</span>
                      </button>
                    </div>
                    
                    <button
                      onClick={() => showToast(`Applied ${offer.title} offer`)}
                      className={`w-full py-3 rounded-xl bg-gradient-to-r ${offer.color} text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}
                    >
                      Apply Coupon
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Payment Offers Section */}
          {activeTab === "payment" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Payment Offers</h2>
                <span className="text-sm text-gray-500">Save more on your booking!</span>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paymentOffers.map((offer) => (
                  <div key={offer.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 flex items-center justify-center">
                          {offer.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-gray-800">{offer.title}</h3>
                          <div className="text-sm text-gray-500">Bank Offer</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{offer.discount}</div>
                        <div className="text-xs text-gray-500">Max Discount</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{offer.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <FiCopy className="text-gray-400" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Use Code</div>
                          <div className="font-mono font-bold">{offer.code}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopyCode(offer.code)}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <FiClock />
                        <span>Expires: {offer.expiry}</span>
                      </div>
                      <span>{offer.terms}</span>
                    </div>
                    
                    <button
                      onClick={() => showToast(`Applied ${offer.title} payment offer`)}
                      className="w-full py-3 bg-gradient-to-r from-[#C5703F] to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                    >
                      Use This Offer
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Gift Cards Section */}
          {activeTab === "giftcards" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Bonus Gift Cards</h2>
                <span className="text-sm text-gray-500">Collect multiple of these</span>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {giftCards.map((card) => (
                  <div key={card.id} className="relative bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                    {card.bonus && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-400 to-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                        BONUS
                      </div>
                    )}
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${card.color} flex items-center justify-center`}>
                          {card.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-gray-800">{card.brand}</h3>
                          <div className="text-lg font-bold text-gray-700">{card.value}</div>
                        </div>
                      </div>
                      {card.collectable && (
                        <button
                          onClick={() => showToast(card.collected ? "Already collected" : `Collected ${card.brand} gift card`)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            card.collected
                              ? "bg-green-100 text-green-600"
                              : "bg-[#C5703F] text-white hover:bg-orange-600"
                          }`}
                        >
                          {card.collected ? "✓ Collected" : "Collect"}
                        </button>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-4">{card.description}</p>
                    
                    <div className="mb-4">
                      <div className="text-sm text-gray-500 mb-1">Gift Card Code</div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 bg-gray-100 px-4 py-2 rounded-lg font-mono font-bold text-gray-800">
                          {card.code}
                        </code>
                        <button
                          onClick={() => handleCopyCode(card.code)}
                          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                          title="Copy code"
                        >
                          <FiCopy />
                        </button>
                      </div>
                    </div>
                    
                    {!card.collectable && (
                      <button
                        onClick={() => showToast(`Redeemed ${card.brand} gift card`)}
                        className="w-full py-3 bg-gradient-to-r from-[#C5703F] to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                      >
                        Redeem Now
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exclusive Offers Section */}
          {activeTab === "exclusive" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Exclusive Offers</h2>
                <span className="text-sm text-gray-500">For logged-in users only</span>
              </div>
              
              {!isLoggedIn ? (
                <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <FaLock className="text-3xl text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-3">Sign In Required</h3>
                  <p className="text-gray-500 mb-6 max-w-md mx-auto">
                    Unlock exclusive offers, gift cards, and loyalty rewards by signing in to your account.
                  </p>
                  <button
                    onClick={handleSignIn}
                    className="bg-gradient-to-r from-[#C5703F] to-orange-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center gap-3"
                  >
                    <FaUnlock />
                    Sign In to Unlock Offers
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {exclusiveOffers.map((offer) => (
                    <div key={offer.id} className="relative bg-white rounded-2xl border-2 border-dashed border-orange-200 p-6 shadow-lg">
                      <div className="absolute -top-3 left-6 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                        EXCLUSIVE
                      </div>
                      
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${offer.color} flex items-center justify-center`}>
                          {offer.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-2xl text-gray-800">{offer.title}</h3>
                          <div className="text-xl font-bold text-green-600 mt-1">{offer.discount}</div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{offer.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="bg-gray-100 px-4 py-2 rounded-lg font-mono font-bold">
                            {offer.code}
                          </div>
                          <button
                            onClick={() => handleCopyCode(offer.code)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Copy code"
                          >
                            <FiCopy />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => showToast(`Applied exclusive ${offer.title} offer`)}
                          className={`px-6 py-3 bg-gradient-to-r ${offer.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300`}
                        >
                          Claim Offer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>

        {/* How to Use Offers */}
        <div className="mt-12 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">How to Use Offers</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-blue-600">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Select an Offer</h4>
                <p className="text-gray-600 text-sm">Browse through available offers and choose the one that suits your booking.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-green-600">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Copy the Code</h4>
                <p className="text-gray-600 text-sm">Click on the copy button to save the coupon code to your clipboard.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-orange-600">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Apply at Checkout</h4>
                <p className="text-gray-600 text-sm">Paste the code during checkout to avail the discount.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => showToast("Shared all offers")}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          title="Share Offers"
        >
          <FiShare2 size={20} />
        </button>
        
        <button
          onClick={() => showToast("Saved all offers")}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          title="Save All"
        >
          <FaGift size={18} />
        </button>
      </div>

      <BottomNav onClick={showToast} />
    </div>
  );
}