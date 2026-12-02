import React from "react";

export default function SiteHeader() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">ProjectFlow</div>
        <nav className="hidden md:flex space-x-6">
          <a href="#features" className="text-gray-600 hover:text-blue-600">
            Features
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-600">
            Pricing
          </a>
        </nav>
      </div>
    </header>
  );
}
