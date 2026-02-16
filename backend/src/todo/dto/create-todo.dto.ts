import { z } from 'zod';

export const CreateTodoSchema = z.object({
    title: z.string().min(1, 'Title is required'),
});

export class CreateTodoDto {
    title: string;
}
