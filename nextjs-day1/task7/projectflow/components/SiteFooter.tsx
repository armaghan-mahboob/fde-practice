import React from "react";

interface SiteFooterProps {
  currentYear: number;
}

export default function SiteFooter({ currentYear }: SiteFooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 text-center mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <p>&copy; {currentYear} ProjectFlow. All rights reserved.</p>
        <p className="text-sm text-gray-500 mt-2">
          Built for the Next.js Learning Workbook.
        </p>
      </div>
    </footer>
  );
}
