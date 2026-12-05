// app/projects/page.tsx
import Link from "next/link";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      {/* Optional: Add a link back to the home page */}
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline">
          &larr; Back to Home
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-6">Projects Directory</h1>
      <p className="mb-6 text-gray-700">
        Select a project to view its details.
      </p>

      <ul className="space-y-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="border p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
          >
            <Link
              href={`/projects/${project.id}`}
              className="text-xl font-semibold text-blue-600 hover:underline"
            >
              {project.name}
            </Link>
            <p className="text-sm text-gray-500 mt-1">
              Status: {project.status}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
