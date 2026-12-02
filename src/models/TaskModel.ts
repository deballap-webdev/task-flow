import { timeStamp } from "console";
import { z } from "zod";

const TaskSchema = z.object({
  title: z.string().max(80),
  description: z.string().optional(),
  timeStamp: z.number().positive(),
  priority: z.enum(["low", "medium", "high"]),
});

type TaskSchemaType = z.infer<typeof TaskSchema>;
