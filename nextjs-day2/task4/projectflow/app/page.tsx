// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center">
      <h1 className="text-5xl font-bold mb-6">ProjectFlow</h1>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl">
        Welcome to the internal project management portal. View your team&apos;s
        active and completed work all in one place.
      </p>

      <Link
        href="/projects"
        className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors text-lg"
      >
        View Projects Directory &rarr;
      </Link>
    </main>
  );
}
