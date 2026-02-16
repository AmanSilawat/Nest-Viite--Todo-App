import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateTodo } from '../../api/todos';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';

const todoSchema = z.object({
    title: z.string().min(1, 'Title is required'),
});

type TodoFormValues = z.infer<typeof todoSchema>;

export const TodoForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<TodoFormValues>({
        resolver: zodResolver(todoSchema),
    });

    const createTodo = useCreateTodo();

    const onSubmit = (data: TodoFormValues) => {
        createTodo.mutate(data, {
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-8">
            <div className="flex-1">
                <Input
                    {...register('title')}
                    placeholder="Add a new todo..."
                    className={errors.title ? 'border-red-500' : ''}
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
            </div>
            <Button type="submit" disabled={createTodo.isPending}>
                {createTodo.isPending ? 'Adding...' : 'Add'}
            </Button>
        </form>
    );
};
