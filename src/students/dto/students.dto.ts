import { z } from 'zod';

export const CreateStudentSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
});

export type CreateStudentDto = z.infer<typeof CreateStudentSchema>;