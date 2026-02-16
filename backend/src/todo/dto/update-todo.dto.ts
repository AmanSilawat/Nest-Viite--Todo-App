import { z } from 'zod';

export const UpdateTodoSchema = z.object({
    title: z.string().min(1).optional(),
    completed: z.boolean().optional(),
});

export class UpdateTodoDto {
    title?: string;
    completed?: boolean;
}
