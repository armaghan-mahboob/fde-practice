import React from "react";
import { cacheLife } from "next/cache";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FeatureCard, { FeatureCardProps } from "@/components/FeatureCard";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const featuresData: FeatureCardProps[] = [
  {
    number: "1",
    title: "Task Tracking",
    description:
      "Keep all your tasks in one place with customizable boards and lists.",
    colorTheme: "blue",
  },
  {
    number: "2",
    title: "Team Collaboration",
    description:
      "Work together in real-time. Comment, share files, and stay aligned.",
    colorTheme: "green",
  },
  {
    number: "3",
    title: "Progress Analytics",
    description:
      "Visualize your team's progress with powerful reporting dashboards.",
    colorTheme: "purple",
  },
];

export default async function Home() {
  const currentYear = await getCurrentYear();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <SiteHeader />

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
              {featuresData.map((feature) => (
                <FeatureCard
                  key={feature.number}
                  number={feature.number}
                  title={feature.title}
                  description={feature.description}
                  colorTheme={feature.colorTheme}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter currentYear={currentYear} />
    </div>
  );
}
