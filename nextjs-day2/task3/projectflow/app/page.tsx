// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="grow w-full p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Welcome to ProjectFlow</h1>
      <section className="mb-6">
        <p className="text-lg text-gray-700">
          ProjectFlow is the ultimate solution for managing your team&apos;s
          projects efficiently. Understand our service before you sign in to get
          started.
        </p>
      </section>

      <section className="p-4 bg-gray-100 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-2">Why choose us?</h2>
        <ul className="list-disc list-inside">
          <li>Streamlined workflows</li>
          <li>Real-time collaboration</li>
          <li>Secure data storage</li>
        </ul>
      </section>

      {/* Added link to the internal dashboard */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-2">Internal Access</h2>
        <p className="text-gray-700 mb-4">
          Are you a team member? Access your internal portal here.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition-colors"
        >
          Go to Dashboard
        </Link>
      </section>
    </main>
  );
}
