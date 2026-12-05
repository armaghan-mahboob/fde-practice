// app/projects/[projectId]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

// Allow this route to block and wait for dynamic params
export const instant = false;

// 1. Typed async params (Next.js 15 requirement)
type Props = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectDetailPage({ params }: Props) {
  // 2. Await the params
  const resolvedParams = await params;
  const projectId = resolvedParams.projectId;

  // 3. Look up project by ID
  const project = projects.find((p) => p.id === projectId);

  // 4. Call notFound() for unknown IDs
  if (!project) {
    notFound();
  }

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <Link
        href="/projects"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        &larr; Back to Projects
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
        <h1 className="text-4xl font-bold mb-4">{project.name}</h1>

        <div className="mb-6">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold 
            ${
              project.status === "Active"
                ? "bg-green-100 text-green-800"
                : project.status === "Completed"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {project.status}
          </span>
        </div>

        <section>
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-700">{project.description}</p>
        </section>

        <section className="mt-6 pt-6 border-t border-gray-100 text-sm text-gray-500">
          <p>Project ID: {project.id}</p>
        </section>
      </div>
    </main>
  );
}
