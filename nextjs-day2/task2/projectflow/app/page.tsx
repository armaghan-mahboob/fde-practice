// app/page.tsx
export default function HomePage() {
  return (
    // Added flex-grow and w-full to ensure it takes up available space
    <main className="grow w-full p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Welcome to ProjectFlow</h1>
      <section className="mb-6">
        <p className="text-lg text-gray-700">
          ProjectFlow is the ultimate solution for managing your team&apos;s
          projects efficiently. Understand our service before you sign in to get
          started.
        </p>
      </section>

      <section className="p-4 bg-gray-100 rounded-lg">
        <h2 className="text-2xl font-semibold mb-2">Why choose us?</h2>
        <ul className="list-disc list-inside">
          <li>Streamlined workflows</li>
          <li>Real-time collaboration</li>
          <li>Secure data storage</li>
        </ul>
      </section>
    </main>
  );
}
