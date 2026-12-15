import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteTaskForm } from "@/components/DeleteTaskForm";
import { getOwnedTask } from "@/lib/tasks/service";

export default async function TaskDetailPage({
  params,
}: {
  params: { taskId: string };
}) {
  const task = await getOwnedTask(params.taskId);

  if (!task) {
    notFound();
  }

  return (
    <main>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <p>Due date: {task.dueDate}</p>
      <p>Status: {task.status}</p>
      <Link href={`/tasks/${task.id}/edit`}>Edit task</Link>
      <DeleteTaskForm taskId={task.id} />
    </main>
  );
}
