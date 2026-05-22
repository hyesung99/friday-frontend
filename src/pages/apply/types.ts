import type { z } from 'zod';
import type { applyFormSchema } from './schema';

export type ApplyForm = z.infer<typeof applyFormSchema>;

export type Course = {
  id: string;
  title: string;
  price: number;
};
