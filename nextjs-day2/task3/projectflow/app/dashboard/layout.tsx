// app/dashboard/layout.tsx
import Link from "next/link";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Dashboard Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-6">Internal Portal</h2>
        <nav aria-label="Dashboard navigation">
          <ul className="space-y-4">
            <li>
              <Link href="/dashboard" className="hover:text-gray-300">
                Dashboard Home
              </Link>
            </li>
            <li>
              <Link href="/dashboard/settings" className="hover:text-gray-300">
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Dashboard Content Area */}
      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
