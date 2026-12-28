import { z } from 'zod';

export const tasksSchema = z.object({
    task : z.string().min(1).trim(),
});

export const updateTasksSchema = tasksSchema.partial();

export type TasksInput = z.infer<typeof tasksSchema>;
export type UpdateTasksInput = z.infer<typeof updateTasksSchema>;

