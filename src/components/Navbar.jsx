import React, { useState } from "react";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Top dark gray header bar */}

      {/* Main white navigation bar */}
      <div className="bg-white shadow-sm border-b border-[#111111] fixed top-0 left-0 right-0 z-50 h-[70px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo section */}
            <div className="flex items-center mb-3">
              <img
                src="/Logo.png"
                alt="Launchzd Logo"
                className="h-10 w-auto"
              />
            </div>

            {/* Navigation links */}
            <div className="flex items-center justify-end space-x-8 flex-1 mr-10">
              <a
                href="#"
                className="text-[#111111] hover:text-orange-500 transition-colors duration-200 font-medium text-sm"
              >
                Home
              </a>
              <a
                href="#"
                className="text-[#111111] hover:text-orange-500 transition-colors duration-200 font-medium text-sm"
              >
                About
              </a>

              {/* Study Destinations dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center text-[#111111] hover:text-orange-500 transition-colors duration-200 font-medium text-sm"
                >
                  Study Destinations
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Dropdown menu */}
                {isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        United States
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        United Kingdom
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Canada
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Australia
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a
                href="#"
                className="text-[#111111] hover:text-orange-500 transition-colors duration-200 font-medium text-sm"
              >
                Contact
              </a>
            </div>

            {/* Sign Up button */}
            <div className="flex items-center">
              <button className="bg-[#E85749] hover:bg-red-600 text-white px-8 py-2 rounded-xl text-sm font-medium transition-colors duration-200">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
