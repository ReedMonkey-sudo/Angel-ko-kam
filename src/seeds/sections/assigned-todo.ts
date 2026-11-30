import db from "@/config/db/index";
import logger from "@/config/logger";
import { todo, assignedTodo } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedAssignedTodos(ctx: SeedContext): Promise<void> {
    // 16.5. Seed Assigned Todos
    logger.info("📋 Seeding assigned todo details...");
    const todoResult = await db.select({ id: todo.id, title: todo.title }).from(todo);
    if (todoResult.length > 0) {
      // NOTE: The assigned_todo table currently only tracks whether a todo is done (isDone).
      // The previous todoId/userId/assignedBy/status columns were removed from the schema,
      // so we map the old "status" concept onto the single boolean `isDone` column:
      //   "completed" -> true, "in-progress"/"pending" -> false.
      await db.insert(assignedTodo).values([
        { isDone: false },
        { isDone: false },
        { isDone: false },
        { isDone: false },
        { isDone: true },
        { isDone: false },
        { isDone: true },
        { isDone: false },
        { isDone: true },
        { isDone: false },
        { isDone: false },
        { isDone: false },
      ]);
      logger.info(`✅ Seeded 12 assigned todo entries`);
    } else {
      logger.info("ℹ️ No todos found to create assignments");
    }

}
