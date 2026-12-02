import React from "react";

export default function CTA() {
  return (
    <section id="cta" className="bg-blue-600 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to streamline your workflow?
        </h2>
        <p className="text-blue-100 mb-8 text-lg">
          Join thousands of teams already using ProjectFlow to ship faster.
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg">
          Start Your Free Trial
        </button>
      </div>
    </section>
  );
}
