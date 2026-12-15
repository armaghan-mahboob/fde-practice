import { notFound } from "next/navigation";
import { TaskForm } from "@/components/TaskForm";
import { getOwnedTask } from "@/lib/tasks/service";

export default async function EditTaskPage({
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
      <h1>Edit task</h1>
      <TaskForm
        mode="edit"
        taskId={task.id}
        initialValues={{
          title: task.title,
          description: task.description,
          dueDate: task.dueDate,
          status: task.status,
        }}
      />
    </main>
  );
}
