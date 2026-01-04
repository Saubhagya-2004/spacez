"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Toast from "@/components/Toast";
import {
  FaLock,
  FaUnlock,
  FaGift,
  FaCreditCard,
  FaCalendarAlt,
  FaStar,
  FaPercent,
  FaTag,
  FaWallet,
  FaRupeeSign,
} from "react-icons/fa";
import { FiCopy, FiShare2, FiClock, FiShoppingBag } from "react-icons/fi";
import {
  MdLocalOffer,
  MdPayment,
  MdCardGiftcard,
} from "react-icons/md";
import { SiHdfcbank, SiPhonepe, SiGooglepay } from "react-icons/si";
import { TbPigMoney } from "react-icons/tb";
import { Copy } from "lucide-react";

export default function OffersPage() {
  const [toast, setToast] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("sitewide");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedOffer, setExpandedOffer] = useState<number | null>(null);
  const [giftCards, setGiftCards] = useState([ // Moved to state
    {
      id: 1,
      brand: "MYNTRA",
      value: "₹1500",
      code: "MYNTRA1500",
      description: "Get this gift voucher on booking above ₹1200",
      discount: "₹1500 OFF",
      expiry: "31 Jan 2025",
      icon: "https://th.bing.com/th/id/OIP.1Wgf9O-RorIenC59I48CvgHaHd?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" ,
      collected: false,
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Myntra_logo.png/800px-Myntra_logo.png",
    },
    {
      id: 2,
      brand: "HAMMER",
      value: "₹1000",
      code: "HAMMER1000",
      description: "Get this gift voucher on booking above ₹1500",
      discount: "₹1000 OFF",
      expiry: "28 Feb 2025",
      icon: "https://th.bing.com/th/id/OIP.7PTyqn-B5S3Oqj_6XCNsDAHaHa?w=159&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      collected: false,
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Hammer_Logo.svg/1024px-Hammer_Logo.svg.png",
    },
    {
      id: 3,
      brand: "BONUS PACK",
      value: "₹1000 + ₹300",
      code: "BONUS1300",
      description: "Assured vouchers up to ₹1000 + ₹300 of retail brands",
      discount: "₹1300 OFF",
      expiry: "15 Mar 2025",
      icon: "https://th.bing.com/th/id/OIP.eiYtQOZ_v0lDWAnMBx1mowHaF9?w=200&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      collected: false,
      brandLogo: "",
    },
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleSignIn = () => {
    setIsLoggedIn(true);
    showToast("Welcome back! Unlocked exclusive offers");
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Copied ${code}`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(`Copied ${code} to clipboard`);
  };

  const toggleExpand = (id: number) => {
    if (expandedOffer === id) {
      setExpandedOffer(null);
    } else {
      setExpandedOffer(id);
    }
  };

  // Add this function to handle claiming gift cards
  const handleClaimGiftCard = (id: number) => {
    setGiftCards(prevCards => 
      prevCards.map(card => 
        card.id === id ? { ...card, collected: true } : card
      )
    );
    const card = giftCards.find(c => c.id === id);
    if (card) {
      showToast(`Claimed ${card.brand} gift card!`);
    }
  };

  // Sitewide Offers Data
  const sitewideOffers = [
    {
      id: 1,
      title: "LONGSTAY",
      code: "LONGSTAY15",
      description:
        "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
      discount: "₹1500 OFF",
      expiry: "31 Dec 2024",
      minAmount: "Min. booking ₹5000",
      fullDetails: {
        validOn: "All properties",
        bookingPeriod: "Any dates",
        stayPeriod: "5+ days for 15%, 30+ days for 20%",
        minBooking: "₹5000",
        maxDiscount: "₹5000",
        termsAndConditions: [
          "Valid on bookings made through website or app",
          "Cannot be combined with other offers",
          "Applicable on base price only",
          "Non-refundable if cancelled",
        ],
      },
    },
    {
      id: 2,
      title: "EARLYBIRD",
      code: "EARLY20",
      description:
        "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
      discount: "₹3000 OFF",
      expiry: "15 Jan 2025",
      minAmount: "Min. booking ₹8000",
      fullDetails: {
        validOn: "Select premium properties",
        bookingPeriod: "Book 30+ days in advance",
        stayPeriod: "5+ days for 15%, 30+ days for 20%",
        minBooking: "₹8000",
        maxDiscount: "₹8000",
        termsAndConditions: [
          "Book at least 30 days before check-in",
          "Valid only on confirmed bookings",
          "Excludes service charges",
          "Limited to first 100 bookings",
        ],
      },
    },
    {
      id: 3,
      title: "RUSHDEAL",
      code: "RUSH10",
      description:
        "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
      discount: "FLAT 10% OFF",
      expiry: "Today Only",
      minAmount: "Valid for same-day",
      fullDetails: {
        validOn: "Last-minute availability",
        bookingPeriod: "Same-day bookings only",
        stayPeriod: "5+ days for 15%, 30+ days for 20%",
        minBooking: "₹3000",
        maxDiscount: "₹2000",
        termsAndConditions: [
          "Book before 6 PM today",
          "Check-in today only",
          "Subject to availability",
          "No modifications allowed",
        ],
      },
    },
  ];

  // Payment Offers Data
  const paymentOffers = [
    {
      id: 1,
      title: "HDFC BANK",
      code: "HDFC500",
      description: "Get this voucher on booking above ₹2500",
      discount: "₹500 OFF",
      expiry: "Limited Period",
      minAmount: "Above ₹2500",
      icon: <SiHdfcbank className="text-red-600 text-2xl" />,
      bankLogo:
        "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
    },
    {
      id: 2,
      title: "PHONEPE UPI",
      code: "PHONEPE200",
      description: "Extra ₹200 off on all UPI payments",
      discount: "₹200 OFF",
      expiry: "31 Dec 2024",
      minAmount: "Min. ₹1000",
      icon: <SiPhonepe className="text-purple-600 text-2xl" />,
      bankLogo:
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/PhonePe_Logo.svg",
    },
    {
      id: 3,
      title: "GOOGLE PAY",
      code: "GPAY150",
      description: "₹150 cashback on Google Pay",
      discount: "₹150 CASHBACK",
      expiry: "20 Dec 2024",
      minAmount: "First transaction",
      icon: <SiGooglepay className="text-blue-600 text-2xl" />,
      bankLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg",
    },
    {
      id: 4,
      title: "PAYTM WALLET",
      code: "PAYTM100",
      description: "₹100 off via PayTM wallet",
      discount: "₹100 OFF",
      expiry: "25 Dec 2024",
      minAmount: "Min. ₹500",
      icon: <FaWallet className="text-teal-600 text-2xl" />,
      bankLogo:
        "https://upload.wikimedia.org/wikipedia/commons/2/2c/Paytm_logo.svg",
    },
  ];

  // Left Badge Component
  const LeftBadge = ({ discount }: { discount: string }) => (
    <div className="bg-[#B8653F] text-white w-20 flex items-center justify-center relative">
      <div className="absolute left-0 top-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute left-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 translate-y-1/2"></div>
      <div className="[writing-mode:vertical-rl] [text-orientation:mixed] font-bold text-sm tracking-wider whitespace-nowrap">
        {discount}
      </div>
      <div className="absolute right-0 top-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute right-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 translate-y-1/2"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Toast Notification */}
      <Toast message={toast} onClose={() => setToast("")} />

      {/* Hero Banner */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Offers</h1>
              <p className="text-gray-600">
                {isLoggedIn
                  ? "Unlocked exclusive additional rewards"
                  : "Sign in to unlock exclusive additional rewards"}
              </p>
            </div>

            {!isLoggedIn && (
              <button
                onClick={handleSignIn}
                className="px-6 py-3 bg-[#C5703F] text-white rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center gap-2"
              >
                <FaLock size={16} />
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6 pb-24">
        {/* Tabs Navigation */}
        <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 border">
          {["sitewide", "payment", "giftcards"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab
                  ? "bg-[#C5703F] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab === "sitewide" && "Sitewide Coupons"}
              {tab === "payment" && "Payment Offers"}
              {tab === "giftcards" && "Gift Cards"}
            </button>
          ))}
        </div>

        {/* Sitewide Coupons Section */}
        {activeTab === "sitewide" && (
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Sitewide coupons:
            </h2>

            <div className="space-y-4">
              {sitewideOffers.map((coupon) => (
                <div
                  key={coupon.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                >
                  <div className="flex">
                    <LeftBadge discount={coupon.discount} />

                    {/* Right Content */}
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-bold text-gray-900">
                          {coupon.code}
                        </h3>
                        <button
                          onClick={() => handleCopy(coupon.code)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-[#B8653F] hover:bg-orange-50 rounded transition-colors"
                        >
                          <Copy size={16} />
                          <span className="font-medium">
                            {copiedCode === coupon.code ? "Copied!" : "Copy"}
                          </span>
                        </button>
                      </div>

                      <p className="text-sm text-gray-600 leading-relaxed mb-3">
                        {coupon.description}
                      </p>

                      <button
                        onClick={() => toggleExpand(coupon.id)}
                        className="text-sm text-[#C5703F] hover:text-orange-700 font-medium flex items-center gap-1"
                      >
                        {expandedOffer === coupon.id ? "Show less" : "Read more"}
                        <span
                          className={`transition-transform text-xs ${
                            expandedOffer === coupon.id ? "rotate-180" : ""
                          }`}
                        >
                          ▼
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedOffer === coupon.id && (
                    <div className="border-t border-gray-200 bg-gray-50 p-4">
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-1">
                            Valid On
                          </h4>
                          <p className="text-sm text-gray-600">
                            {coupon.fullDetails.validOn}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-1">
                            Booking Period
                          </h4>
                          <p className="text-sm text-gray-600">
                            {coupon.fullDetails.bookingPeriod}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-1">
                            Stay Period
                          </h4>
                          <p className="text-sm text-gray-600">
                            {coupon.fullDetails.stayPeriod}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-1">
                            Minimum Booking
                          </h4>
                          <p className="text-sm text-gray-600">
                            ₹{coupon.fullDetails.minBooking}
                          </p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-1">
                          Maximum Discount
                        </h4>
                        <p className="text-sm text-[#C5703F] font-medium">
                          ₹{coupon.fullDetails.maxDiscount}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">
                          Terms & Conditions
                        </h4>
                        <ul className="space-y-1">
                          {coupon.fullDetails.termsAndConditions.map(
                            (term, index) => (
                              <li
                                key={index}
                                className="text-sm text-gray-600 flex items-start gap-2"
                              >
                                <span className="text-[#C5703F] mt-1">•</span>
                                <span>{term}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <button
                        onClick={() => {
                          handleCopy(coupon.code);
                          showToast("Code copied! Apply at checkout");
                        }}
                        className="w-full mt-4 py-2.5 bg-[#C5703F] text-white rounded-lg font-medium hover:bg-orange-700 transition-colors"
                      >
                        Copy Code & Apply
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Offers Section */}
        {activeTab === "payment" && (
  <div className="space-y-6">
    <div className="bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Payment offers:</h2>
        <MdPayment className="text-green-500 text-2xl" />
      </div>

      <p className="text-gray-600 mb-6">
        Save more on your bookings! up to 15% Off on select payment methods
      </p>

      <div className="space-y-4">
        {paymentOffers.map((offer) => {
          // Determine badge color based on discount amount
          let badgeColor = "bg-[#B8653F]"; 
          
          if (offer.discount.includes("500")) {
            badgeColor = "bg-gradient-to-r from-cyan-500 to-blue-500";
          } else if (offer.discount.includes("200")) {
            badgeColor = "bg-gradient-to-r from-purple-500 to-gray-200";
          } else if (offer.discount.includes("150")) {
            badgeColor = "bg-blue-400";
          } else if (offer.discount.includes("100")) {
            badgeColor = "bg-teal-300";
          }

          return (
            <div
              key={offer.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <div className="flex">{/* Left Badge with dynamic color */}
                <div className={`${badgeColor} text-white w-16 flex items-center justify-center relative`}>
                  <div className="absolute left-0 top-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute left-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 translate-y-1/2"></div>
                  <div className="[writing-mode:vertical-rl] [text-orientation:mixed] font-bold text-sm tracking-wider whitespace-nowrap">
                    {offer.discount}
                  </div>
                  <div className="absolute right-0 top-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute right-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 translate-y-1/2"></div>
                </div>

              
                <div className="flex-1 p-2">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        {offer.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {offer.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {offer.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(offer.code)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-[#B8653F] hover:bg-orange-50 rounded transition-colors"
                    >
                      <Copy size={16} />
                      <span className="font-medium">
                        {copiedCode === offer.code ? "Copied!" : "Copy"}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                    <div className="text-sm text-gray-600 flex items-center gap-1">
                      <FiClock size={14} />
                      <span>{offer.expiry}</span>
                    </div>

                    <button
                      onClick={() =>
                        showToast(`Applied ${offer.title} payment offer`)
                      }
                      className="px-4 py-2 bg-teal-400 text-white rounded-lg text-sm font-medium hover:bg-teal-500 transition-colors"
                    >
                      Use Offer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
)}

        {/* Gift Cards Section - UPDATED WITH WORKING CLAIM FUNCTIONALITY */}
       {activeTab === "giftcards" && (
  <div className="space-y-6">
    <div className="bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Bonus gift cards:</h2>
        <FaGift className="text-pink-400 text-2xl" />
      </div>

      <p className="text-gray-600 mb-6">
        Collect multiple of these. Assured vouchers up to ₹1000 + ₹300
        of retail brands.
      </p>

      <div className="space-y-4">
        {giftCards.map((card) => {
          let badgeColor = "bg-[#B8653F]"; 
          
          if (card.brand === "MYNTRA") {
            badgeColor = "bg-gradient-to-r from-pink-500 to-pink-400";
          } else if (card.brand === "HAMMER") {
            badgeColor = "bg-gradient-to-r from-orange-500 to-orange-400";
          } else if (card.brand === "BONUS PACK") {
            badgeColor = "bg-gradient-to-r from-red-500 to-red-400";
          }

          return (
            <div
              key={card.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <div className="flex">
                {/* Left Badge with dynamic color */}
                <div className={`${badgeColor} text-white w-16 flex items-center justify-center relative`}>
                  <div className="absolute left-0 top-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute left-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full -translate-x-1/2 translate-y-1/2"></div>
                  <div className="[writing-mode:vertical-rl] [text-orientation:mixed] font-bold text-sm tracking-wider whitespace-nowrap">
                    {card.value}
                  </div>
                  <div className="absolute right-0 top-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute right-0 bottom-1 w-3 h-3 bg-gray-50 rounded-full translate-x-1/2 translate-y-1/2"></div>
                </div>

                {/* Right Content */}
                <div className="flex-1 p-2">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img 
                          src={card.icon} 
                          alt={card.brand} 
                          className="w-8 h-8 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxNCIgZmlsbD0iI0U0RTVFNyIvPjx0ZXh0IHg9IjE2IiB5PSIyMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Z2lmdDwvdGV4dD48L3N2Zz4=";
                          }}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {card.brand}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(card.code)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-[#B8653F] hover:bg-orange-50 rounded transition-colors"
                    >
                      <Copy size={16} />
                      <span className="font-medium">
                        {copiedCode === card.code ? "Copied!" : "Copy"}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                    <div className="text-sm text-gray-600 flex items-center gap-1">
                      <FiClock size={14} />
                      <span>Expires: {card.expiry}</span>
                    </div>

                    <button
                      onClick={() => handleClaimGiftCard(card.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        card.collected
                          ? "bg-green-100 text-green-700 border border-green-200 cursor-default"
                          : card.brand === "MYNTRA"
                          ? "bg-gradient-to-r from-pink-500 to-pink-400 hover:from-pink-600 hover:to-pink-500 text-white"
                          : card.brand === "HAMMER"
                          ? "bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white"
                          : card.brand === "BONUS PACK"
                          ? "bg-gradient-to-r from-red-500 to-red-400 hover:from-red-600 hover:to-red-500 text-white"
                          : "bg-[#C5703F] text-white hover:bg-orange-700"
                      }`}
                      disabled={card.collected}
                    >
                      {card.collected ? "✓ Collected" : "Claim"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Additional Info Box */}
    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <FaRupeeSign className="text-blue-600" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">
            How to claim gift cards?
          </h3>
          <p className="text-sm text-gray-600">
            Complete your booking to receive gift cards
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
            <span className="text-sm font-bold text-blue-600">1</span>
          </div>
          <p className="text-xs text-gray-600">Book a stay</p>
        </div>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
            <span className="text-sm font-bold text-blue-600">2</span>
          </div>
          <p className="text-xs text-gray-600">Complete payment</p>
        </div>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
            <span className="text-sm font-bold text-blue-600">3</span>
          </div>
          <p className="text-xs text-gray-600">Get gift card</p>
        </div>
      </div>
    </div>
  </div>
)}

        {/* Terms and Conditions */}
        <div className="mt-8 bg-white rounded-xl border p-5">
          <h3 className="font-bold text-gray-900 mb-3">Terms & Conditions</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#C5703F] mt-1">•</span>
              <span>
                Offers are valid only on minimum booking amount mentioned
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5703F] mt-1">•</span>
              <span>Only one offer can be applied per booking</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5703F] mt-1">•</span>
              <span>
                Gift cards will be delivered within 24 hours of booking
                completion
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C5703F] mt-1">•</span>
              <span>Offers cannot be clubbed with any other promotion</span>
            </li>
          </ul>
        </div>
      </div>
      <BottomNav onClick={showToast} />
    </div>
  );
}