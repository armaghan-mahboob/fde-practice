import Link from "next/link";
import { getOwnedTasks } from "@/lib/tasks/service";

export default async function TasksPage() {
  const tasks = await getOwnedTasks();

  return (
    <main>
      <h1>Tasks</h1>
      <Link href="/tasks/new">Create task</Link>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link href={`/tasks/${task.id}`}>{task.title}</Link> — {task.status}{" "}
            — Due {task.dueDate}
          </li>
        ))}
      </ul>
    </main>
  );
}
