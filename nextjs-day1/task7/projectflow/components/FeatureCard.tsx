import React from "react";

export type FeatureCardProps = {
  number: string;
  title: string;
  description: string;
  colorTheme: "blue" | "green" | "purple";
};

export default function FeatureCard({
  number,
  title,
  description,
  colorTheme,
}: FeatureCardProps) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <article className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-xl font-bold ${colorMap[colorTheme]}`}
        aria-hidden="true"
      >
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </article>
  );
}
