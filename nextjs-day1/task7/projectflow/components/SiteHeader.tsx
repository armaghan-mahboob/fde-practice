import React from "react";

export default function SiteHeader() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">ProjectFlow</div>

        {/* Added items-center to vertically align text and button */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center space-x-6"
        >
          <a
            href="#features"
            className="text-gray-600 hover:text-blue-600 font-medium"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-gray-600 hover:text-blue-600 font-medium"
          >
            How it Works
          </a>
          <a
            href="#cta"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
