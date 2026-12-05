// app/dashboard/settings/layout.tsx
import Link from "next/link";
import { ReactNode } from "react";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      {/* Settings Sub-navigation */}
      <div className="border-b border-gray-300 mb-6 pb-4">
        <h2 className="text-xl font-semibold mb-4">Settings</h2>
        <nav aria-label="Settings navigation">
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/dashboard/settings"
                className="text-blue-600 hover:underline"
              >
                General
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/settings/profile"
                className="text-blue-600 hover:underline"
              >
                Profile
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Settings Page Content */}
      <div>{children}</div>
    </div>
  );
}
