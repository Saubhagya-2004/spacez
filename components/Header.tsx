"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header_logo from "../public/Homepage_logo.webp";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { BiSolidOffer } from "react-icons/bi";
import { BsFillPersonFill, BsArrowRight } from "react-icons/bs";
import { FaChevronDown, FaWhatsapp, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { MdOutlineLogin, MdAccountCircle, MdSettings } from "react-icons/md";
import { RiDashboardFill } from "react-icons/ri";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const handleWhatsAppClick = () => {
    const phoneNumber = "8608600718";
    const message = "Hi, I'm interested in your properties!";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleSignIn = () => {
    setIsProfileOpen(false);
    // Add your sign-in logic here
    console.log("Sign in clicked");
    // You can redirect to sign-in page or open modal
  };

  return (
    <>
      <header className="flex justify-between items-center p-4 bg-gradient-to-r from-white to-orange-50 shadow-lg sticky top-0 z-50 border-b border-orange-100">
        <div className="flex items-center">
          <Image
            src={Header_logo}
            alt="logo"
            className="w-auto h-12 md:h-16 object-contain hover:scale-105 transition-transform duration-300"
            priority
          />
        </div>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {/* Wishlist Button */}
          <button className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105">
            <FiHeart size={20} className="text-[#C5703F] group-hover:animate-pulse" />
            <span className="font-semibold text-gray-700">Wishlist</span>
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </div>
          </button>

          {/* Offers Button */}
          <button className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105">
            <BiSolidOffer size={20} className="text-green-500 group-hover:rotate-12 transition-transform" />
            <span className="font-semibold text-gray-700">Offers</span>
            <div className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              5
            </div>
          </button>

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <div className="relative">
              <FaWhatsapp size={24} className="text-green-500 group-hover:scale-110 transition-transform" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <span className="font-semibold text-gray-700">Chat Now</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={toggleProfile}
              className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              <div className="relative">
                <BsFillPersonFill size={22} className="text-[#C5703F] group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 rounded-full bg-orange-200 opacity-20"></div>
              </div>
              <span className="font-semibold text-gray-700 hidden lg:inline">Profile</span>
              <FaChevronDown 
                size={14} 
                className={`text-[#C5703F] transition-transform duration-300 ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-orange-100 overflow-hidden animate-fadeIn">
                {/* Profile Header */}
                <div className="bg-gradient-to-r from-[#C5703F] to-orange-500 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/30">
                      <FaUserCircle size={40} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Welcome!</h3>
                      <p className="text-white/80 text-sm">Sign in to access your account</p>
                    </div>
                  </div>
                </div>

                {/* Dropdown Items */}
                <div className="p-2">
                  <button
                    onClick={handleSignIn}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200 group hover:scale-[1.02]"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#C5703F] to-orange-500 flex items-center justify-center">
                      <MdOutlineLogin size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Sign In / Register</p>
                      <p className="text-xs text-gray-500">Access your bookings & preferences</p>
                    </div>
                    <BsArrowRight className="ml-auto text-[#C5703F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>

                  <div className="border-t border-gray-100 my-2"></div>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200 group hover:scale-[1.02]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-purple-500 flex items-center justify-center">
                      <RiDashboardFill size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Dashboard</p>
                      <p className="text-xs text-gray-500">Manage your bookings</p>
                    </div>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200 group hover:scale-[1.02]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-center">
                      <MdAccountCircle size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">My Account</p>
                      <p className="text-xs text-gray-500">Profile & preferences</p>
                    </div>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200 group hover:scale-[1.02]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 flex items-center justify-center">
                      <MdSettings size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Settings</p>
                      <p className="text-xs text-gray-500">Preferences & notifications</p>
                    </div>
                  </a>

                  <div className="border-t border-gray-100 my-2"></div>

                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 transition-all duration-200 group">
                    <FaSignOutAlt className="text-gray-500" />
                    <span className="font-semibold text-gray-700">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl text-gray-700 hover:text-[#C5703F] transition-all duration-300 hover:scale-110"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <RxCross2 /> : <GiHamburgerMenu />}
        </button>

        {/* Mobile Profile & WhatsApp (Hidden on desktop) */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={handleWhatsAppClick}
            className="relative p-2.5 rounded-full bg-gradient-to-r from-green-50 to-green-100 border border-green-200"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={22} className="text-green-500" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
          </button>

          <button
            onClick={toggleProfile}
            className="relative p-2.5 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200"
            aria-label="Profile menu"
          >
            <BsFillPersonFill size={20} className="text-[#C5703F]" />
            {isProfileOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-orange-100 z-50 animate-fadeIn">
                <button
                  onClick={handleSignIn}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-t-xl bg-gradient-to-r from-[#C5703F] to-orange-500 text-white hover:opacity-90 transition-opacity"
                >
                  <MdOutlineLogin size={22} />
                  <span className="font-semibold">Sign In</span>
                </button>
                <div className="p-2">
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-orange-50">
                    <RiDashboardFill size={18} className="text-[#C5703F]" />
                    <span className="text-sm">Dashboard</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-orange-50">
                    <MdAccountCircle size={18} className="text-[#C5703F]" />
                    <span className="text-sm">My Account</span>
                  </a>
                </div>
              </div>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay with Enhanced Animation */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ease-out ${
          isMenuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Animated Backdrop */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/20 backdrop-blur-sm transition-all duration-500 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={toggleMenu}
        />

        {/* Glassmorphism Slide-in Menu */}
        <div
          className={`absolute top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-xl shadow-2xl transform transition-all duration-500 ease-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header with Logo */}
          <div className="p-6 border-b border-orange-100">
            <div className="flex justify-between items-center mb-4">
              <Image
                src={Header_logo}
                alt="logo"
                className="w-auto h-10 object-contain"
                priority
              />
              <button
                onClick={toggleMenu}
                className="p-2 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 hover:border-[#C5703F] transition-all duration-300"
                aria-label="Close menu"
              >
                <RxCross2 size={20} className="text-[#C5703F]" />
              </button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-2 mb-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-green-50 to-green-100 border border-green-200 text-sm">
                <FiHeart size={16} className="text-[#C5703F]" />
                Wishlist
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 text-sm">
                <BiSolidOffer size={16} className="text-green-500" />
                Offers
              </button>
            </div>
          </div>

          {/* Menu Content with Scroll */}
          <div className="h-[calc(100%-180px)] overflow-y-auto p-6">
            <nav className="flex flex-col space-y-4">
              <a
                href="#"
                className="group relative flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg"
                onClick={toggleMenu}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#C5703F] to-orange-500 flex items-center justify-center">
                    <span className="text-white">🏠</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-gray-800">Explore All Stays</h3>
                    <p className="text-xs text-gray-500">Discover perfect accommodations</p>
                  </div>
                </div>
                <BsArrowRight className="text-[#C5703F] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <button
                onClick={() => {
                  handleWhatsAppClick();
                  toggleMenu();
                }}
                className="group relative flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-white to-green-50 border-2 border-green-200 hover:border-green-500 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-green-500 flex items-center justify-center">
                    <FaWhatsapp size={20} className="text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-gray-800">Chat on WhatsApp</h3>
                    <p className="text-xs text-gray-500">Instant response guaranteed</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-6 h-6 bg-green-400 rounded-full animate-ping opacity-75"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BsArrowRight className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </button>

              <a
                href="tel:8608600718"
                className="group relative flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-white to-blue-50 border-2 border-blue-200 hover:border-blue-500 transition-all duration-300 hover:shadow-lg"
                onClick={toggleMenu}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-center">
                    <span className="text-white">📞</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-gray-800">Call Us</h3>
                    <p className="text-xs text-gray-500">8608600718</p>
                  </div>
                </div>
                <BsArrowRight className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="#"
                className="group relative flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-white to-purple-50 border-2 border-purple-200 hover:border-purple-500 transition-all duration-300 hover:shadow-lg"
                onClick={toggleMenu}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white">📱</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-gray-800">Mobile App</h3>
                    <p className="text-xs text-gray-500">Better experience on app</p>
                  </div>
                </div>
                <BsArrowRight className="text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              {/* Additional Links */}
              <div className="pt-6 mt-4 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-500 mb-3">More Options</h4>
                <div className="grid grid-cols-2 gap-2">
                  <a href="#" className="p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all text-center">
                    <span className="block text-lg mb-1">💰</span>
                    <span className="text-xs font-medium text-gray-700">Pricing</span>
                  </a>
                  <a href="#" className="p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all text-center">
                    <span className="block text-lg mb-1">📖</span>
                    <span className="text-xs font-medium text-gray-700">Blog</span>
                  </a>
                  <a href="#" className="p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all text-center">
                    <span className="block text-lg mb-1">❓</span>
                    <span className="text-xs font-medium text-gray-700">FAQ</span>
                  </a>
                  <a href="#" className="p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all text-center">
                    <span className="block text-lg mb-1">✉️</span>
                    <span className="text-xs font-medium text-gray-700">Contact</span>
                  </a>
                </div>
              </div>
            </nav>
          </div>

          {/* Footer with Social Links */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-orange-100 bg-white/80 backdrop-blur-sm">
            <p className="text-center text-sm text-gray-500 mb-3">Connect with us</p>
            <div className="flex justify-center gap-4">
              {["📘", "📷", "🐦", "📹"].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 flex items-center justify-center text-lg hover:bg-gradient-to-r hover:from-[#C5703F] hover:to-orange-500 hover:text-white hover:scale-110 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations to tailwind.config */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}