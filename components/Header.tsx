"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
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
  const [mounted, setMounted] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    console.log("Sign in clicked");
  };

  // Don't render animations on server to avoid hydration errors
  if (!mounted) {
    return (
      <header className="flex justify-between items-center p-4 bg-gradient-to-r from-white to-orange-50 shadow-lg sticky top-0 z-50 border-b border-orange-100">
        <div className="flex items-center">
          <Image
            src={Header_logo}
            alt="logo"
            className="w-auto h-12 md:h-16 object-contain"
            priority
          />
        </div>
        <button className="md:hidden text-2xl text-gray-700">
          <GiHamburgerMenu />
        </button>
      </header>
    );
  }

  return (
    <>
      <header className="flex justify-between items-center p-4 bg-gradient-to-r from-white to-orange-50 shadow-lg sticky top-0 z-50 border-b border-orange-100">
        <div className="flex items-center">
          <Image
            src={Header_logo}
            alt="logo"
            className="w-auto h-10 md:h-14 object-contain hover:scale-105 transition-transform duration-300"
            priority
          />
        </div>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <button className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105">
            <FiHeart size={20} className="text-[#C5703F]" />
            <span className="font-semibold text-gray-700">Wishlist</span>
           
          </button>

          <button className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105">
            <BiSolidOffer size={20} className="text-green-500" />
            <span className="font-semibold text-gray-700">Offers</span>
            <div className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              5
            </div>
          </button>

          <button
            onClick={handleWhatsAppClick}
            className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <div className="relative">
              <FaWhatsapp size={24} className="text-green-500" />
            </div>
            <span className="font-semibold text-gray-700">Chat Now</span>
          </button>

          <div className="relative" ref={profileRef}>
            <button
              onClick={toggleProfile}
              className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200 hover:border-[#C5703F] transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              <div className="relative">
                <BsFillPersonFill size={22} className="text-[#C5703F]" />
              </div>
              <span className="font-semibold text-gray-700 hidden lg:inline">Profile</span>
              <FaChevronDown 
                size={14} 
                className={`text-[#C5703F] transition-transform duration-300 ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-orange-100 overflow-hidden">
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

                <div className="p-2">
                  <button
                    onClick={handleSignIn}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#C5703F] to-orange-500 flex items-center justify-center">
                      <MdOutlineLogin size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Sign In / Register</p>
                      <p className="text-xs text-gray-500">Access your bookings & preferences</p>
                    </div>
                    <BsArrowRight className="ml-auto text-[#C5703F]" />
                  </button>

                  <div className="border-t border-gray-100 my-2"></div>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-purple-500 flex items-center justify-center">
                      <RiDashboardFill size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Dashboard</p>
                      <p className="text-xs text-gray-500">Manage your bookings</p>
                    </div>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-center">
                      <MdAccountCircle size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">My Account</p>
                      <p className="text-xs text-gray-500">Profile & preferences</p>
                    </div>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-orange-50 transition-all duration-200">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 flex items-center justify-center">
                      <MdSettings size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Settings</p>
                      <p className="text-xs text-gray-500">Preferences & notifications</p>
                    </div>
                  </a>

                  <div className="border-t border-gray-100 my-2"></div>

                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 transition-all duration-200">
                    <FaSignOutAlt className="text-gray-500" />
                    <span className="font-semibold text-gray-700">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>


        <div className="flex items-center gap-3 md:hidden">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="p-2.5 rounded-full bg-gradient-to-r from-green-50 to-green-100 border border-green-200"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={20} className="text-green-500" />
          </button>

          {/* Profile Button */}
          <button
            onClick={toggleProfile}
            className="relative p-2.5 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200"
            aria-label="Profile menu"
          >
            <BsFillPersonFill size={18} className="text-[#C5703F]" />
          </button>

          <button
            onClick={toggleMenu}
            className="p-2 text-gray-700 hover:text-[#C5703F] transition-all duration-300"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <RxCross2 size={24} /> : <GiHamburgerMenu size={24} />}
          </button>
        </div>

        {isProfileOpen && (
          <div className="md:hidden absolute top-16 right-3 mt-2 w-56 bg-white rounded-xl shadow-xl border border-orange-100 z-50">
            <button
              onClick={handleSignIn}
              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-t-xl bg-gradient-to-r from-[#C5703F] to-orange-500 text-white"
            >
              <MdOutlineLogin size={20} />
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
      </header>


      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleMenu}
          />

          <div className="absolute top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300">
            <div className="pt-10 border-b border-orange-100">
              <div className="flex justify-between items-center mb-4">
                <Image
                  src={Header_logo}
                  alt="logo"
                  className="h-10 object-contain"
                  priority
                />
                <button
                  onClick={toggleMenu}
                  className="p-2 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200"
                  aria-label="Close menu"
                >
                  <RxCross2 size={18} className="text-[#C5703F]" />
                </button>
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-green-50 to-green-100 border border-green-200 text-sm">
                  <FiHeart size={14} className="text-[#C5703F]" />
                  Wishlist
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 text-sm">
                  <BiSolidOffer size={14} className="text-green-500" />
                  Offers
                </button>
              </div>
            </div>

            <div className="h-[calc(100%-140px)] overflow-y-auto p-4">
              <nav className="flex flex-col space-y-3">
                <a
                  href="#"
                  className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-white to-orange-50 border-2 border-orange-200"
                  onClick={toggleMenu}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#C5703F] to-orange-500 flex items-center justify-center">
                      <span className="text-white text-sm">🏠</span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-gray-800 text-sm">Explore All Stays</h3>
                    </div>
                  </div>
                  <BsArrowRight className="text-[#C5703F]" />
                </a>

                <button
                  onClick={() => {
                    handleWhatsAppClick();
                    toggleMenu();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-white to-green-50 border-2 border-green-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-green-500 flex items-center justify-center">
                      <FaWhatsapp size={18} className="text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-gray-800 text-sm">Chat on WhatsApp</h3>
                    </div>
                  </div>
                  <BsArrowRight className="text-green-500" />
                </button>

                <a
                  href="tel:8608600718"
                  className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-white to-blue-50 border-2 border-blue-200"
                  onClick={toggleMenu}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-center">
                      <span className="text-white text-sm">📞</span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-gray-800 text-sm">Call Us</h3>
                      <p className="text-xs text-gray-500">8608600718</p>
                    </div>
                  </div>
                  <BsArrowRight className="text-blue-500" />
                </a>

                <a
                  href="#"
                  className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-white to-purple-50 border-2 border-purple-200"
                  onClick={toggleMenu}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-purple-500 flex items-center justify-center">
                      <span className="text-white text-sm">📱</span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-gray-800 text-sm">Mobile App</h3>
                    </div>
                  </div>
                  <BsArrowRight className="text-purple-500" />
                </a>

              
              </nav>
            </div>

            
            </div>
          </div>
      )}
    </>
  );
}