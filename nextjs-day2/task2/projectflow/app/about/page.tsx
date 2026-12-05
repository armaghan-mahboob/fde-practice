// app/about/page.tsx
export default function AboutPage() {
  return (
    <main className="grow w-full p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">About ProjectFlow</h1>
      <section>
        <p className="text-lg text-gray-700 mb-4">
          Founded in 2024, ProjectFlow was built with a simple mission: to help
          teams focus on the work that matters and eliminate the noise.
        </p>
        <p className="text-lg text-gray-700">
          We believe that project management software should be intuitive, fast,
          and accessible to everyone on the team.
        </p>
      </section>
    </main>
  );
}
