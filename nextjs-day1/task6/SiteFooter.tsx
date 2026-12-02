import React from "react";

interface SiteFooterProps {
  currentYear: number;
}

export default function SiteFooter({ currentYear }: SiteFooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 text-center">
      <p>&copy; {currentYear} ProjectFlow. All rights reserved.</p>
    </footer>
  );
}
