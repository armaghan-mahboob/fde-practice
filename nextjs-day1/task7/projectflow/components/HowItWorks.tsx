import React from "react";

const steps = [
  {
    step: "01",
    title: "Create a Project",
    desc: "Set up your workspace in seconds and invite your team.",
  },
  {
    step: "02",
    title: "Add Tasks",
    desc: "Break down your project into manageable, trackable tasks.",
  },
  {
    step: "03",
    title: "Track Progress",
    desc: "Monitor your team's velocity and hit your deadlines.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            How It Works
          </h2>
          <p className="text-gray-600">
            Get up and running in three simple steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((item) => (
            <div key={item.step} className="text-center">
              <div className="text-4xl font-extrabold text-blue-200 mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
