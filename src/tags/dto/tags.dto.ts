import { z } from 'zod';

export const CreateTagSchema = z.object({
  name: z.string().min(2).max(30).trim(),
});

export type CreateTagDto = z.infer<typeof CreateTagSchema>;