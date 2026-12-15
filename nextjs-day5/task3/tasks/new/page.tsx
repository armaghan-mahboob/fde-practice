import { TaskForm } from "@/components/TaskForm";

export default function NewTaskPage() {
  return (
    <main>
      <h1>Create task</h1>
      <TaskForm mode="create" />
    </main>
  );
}
