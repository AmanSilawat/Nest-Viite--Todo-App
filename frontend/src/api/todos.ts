import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './client';

export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

export interface CreateTodoDto {
    title: string;
}

export interface UpdateTodoDto {
    title?: string;
    completed?: boolean;
}

export const useTodos = () => {
    return useQuery({
        queryKey: ['todos'],
        queryFn: async () => {
            const { data } = await api.get<Todo[]>('/todos');
            return data;
        },
    });
};

export const useCreateTodo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newTodo: CreateTodoDto) => {
            const { data } = await api.post<Todo>('/todos', newTodo);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
    });
};

export const useUpdateTodo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, ...updates }: UpdateTodoDto & { id: number }) => {
            const { data } = await api.patch<Todo>(`/todos/${id}`, updates);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
    });
};

export const useDeleteTodo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/todos/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
    });
};
