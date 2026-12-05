// app/services/page.tsx
export default function ServicesPage() {
  return (
    <main className="grow w-full p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Our Services</h1>
      <section>
        <p className="text-lg text-gray-700 mb-6">
          ProjectFlow offers a range of features designed to make your life
          easier.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border p-4 rounded shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Task Management</h2>
            <p>Assign tasks, set deadlines, and track progress seamlessly.</p>
          </div>

          <div className="border p-4 rounded shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Time Tracking</h2>
            <p>
              Understand where your team&apos;s time is going with built-in
              timers.
            </p>
          </div>

          <div className="border p-4 rounded shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Reporting</h2>
            <p>Generate insightful reports to make data-driven decisions.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
