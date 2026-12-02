import React from "react";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  const currentYear = await getCurrentYear();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Semantic Header & Hero Section */}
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

      <main className="grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Manage Your Projects{" "}
            <span className="text-blue-600">Seamlessly</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            ProjectFlow gives your team the clarity and tools needed to deliver
            projects on time, every time. Say goodbye to scattered tasks.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
            Get Started for Free
          </button>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">
                Why Choose ProjectFlow?
              </h2>
              <p className="text-gray-600">
                Everything you need to manage your workflow efficiently.
              </p>
            </div>

            {/* Responsive CSS Grid for Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Feature 1 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Task Tracking</h3>
                <p className="text-gray-600">
                  Keep all your tasks in one place with customizable boards and
                  lists.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Team Collaboration
                </h3>
                <p className="text-gray-600">
                  Work together in real-time. Comment, share files, and stay
                  aligned.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Progress Analytics
                </h3>
                <p className="text-gray-600">
                  Visualize your team&apos;s progress with powerful reporting
                  dashboards.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Semantic Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 text-center">
        <p>&copy; {currentYear} ProjectFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}
