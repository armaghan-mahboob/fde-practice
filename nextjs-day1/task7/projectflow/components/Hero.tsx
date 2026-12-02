import React from "react";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900">
        Manage Your Projects <span className="text-blue-600">Seamlessly</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
        ProjectFlow gives your team the clarity and tools needed to deliver
        projects on time, every time. Say goodbye to scattered tasks.
      </p>
      <a
        href="#cta"
        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
      >
        Get Started for Free
      </a>
    </section>
  );
}
