import { z } from 'zod';

export const CreateCourseSchema = z.object({
  title: z.string().min(5).max(100),
  Description: z.string().min(10),
  // Validates that the prerequisite is a number or null
  prerequisiteId: z.number().positive().optional().nullable(),
  // Validates an array of existing tag IDs
  tagIds: z.array(z.number().positive()).optional(),
  // Validates an array of existing student IDs
  studentIds: z.array(z.number().positive()).optional(),
});

export type CreateCourseDto = z.infer<typeof CreateCourseSchema>;