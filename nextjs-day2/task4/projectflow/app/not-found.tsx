// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center">
      <h2 className="text-4xl font-bold mb-4">404 - Project Not Found</h2>
      <p className="text-lg text-gray-600 mb-8">
        We couldn&apos;t find the project you were looking for. It may have been
        moved or deleted.
      </p>
      <Link
        href="/"
        className="bg-blue-600 text-white font-semibold py-2 px-6 rounded hover:bg-blue-700 transition-colors"
      >
        Return to Directory
      </Link>
    </main>
  );
}
