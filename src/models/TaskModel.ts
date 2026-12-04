import { z } from "zod";

const TaskSchema = z.object({
  title: z
    .string()
    .max(80, "Max Limit Exceeded!")
    .trim()
    .nonempty("Title is required")
    .trim(),
  description: z.string().trim().optional(),
  priority: z.enum(["low", "medium", "high"]),
});

export type TaskSchemaType = z.infer<typeof TaskSchema>;
export default TaskSchema;
