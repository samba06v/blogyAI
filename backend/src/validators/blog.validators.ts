import { z } from 'zod';

export const blogGenerationSchema = z.object({
  body: z.object({
    primaryKeyword: z.string().min(2),
    tone: z.enum(['professional', 'casual', 'technical', 'conversational']).optional(),
    wordCount: z.number().optional(),
    projectId: z.string().optional(),
  }),
});

export const blogUpdateSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    content: z.string().optional(),
    status: z.enum(['DRAFT', 'APPROVED', 'PUBLISHED']).optional(),
  }),
});
