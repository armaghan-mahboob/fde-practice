import { unstable_cacheTag as cacheTag } from "next/cache";
import { TaskBoard } from "@/components/TaskBoard";
import { BOARD_CACHE_TAG, listTasksByOwner } from "@/lib/board/dal";
import { getTrustedSessionUser } from "@/lib/session";

async function getBoardTasks() {
  "use cache";
  cacheTag(BOARD_CACHE_TAG);
  const user = await getTrustedSessionUser();
  return listTasksByOwner(user.id);
}

export default async function BoardPage() {
  const tasks = await getBoardTasks();

  return (
    <main>
      <h1>ProjectFlow Task Board</h1>
      <TaskBoard initialTasks={tasks} />
    </main>
  );
}
