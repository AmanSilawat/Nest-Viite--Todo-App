import { useReducer } from 'react';
import { useTodos, useUpdateTodo, useDeleteTodo } from '../../api/todos';
import { Button } from '../atoms/Button';
import { cn } from '../../lib/utils';

type FilterType = 'all' | 'active' | 'completed';

type State = {
    filter: FilterType;
};

type Action = { type: 'SET_FILTER'; payload: FilterType };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_FILTER':
            return { ...state, filter: action.payload };
        default:
            return state;
    }
};

export const TodoList = () => {
    const { data: todos, isLoading, isError } = useTodos();
    const updateTodo = useUpdateTodo();
    const deleteTodo = useDeleteTodo();

    const [state, dispatch] = useReducer(reducer, { filter: 'all' });

    if (isLoading) return <div>Loading todos...</div>;
    if (isError) return <div>Error loading todos</div>;

    const filteredTodos = todos?.filter((todo) => {
        if (state.filter === 'active') return !todo.completed;
        if (state.filter === 'completed') return todo.completed;
        return true;
    });

    return (
        <div className="space-y-4">
            <div className="flex justify-center gap-2 mb-4">
                {(['all', 'active', 'completed'] as const).map((f) => (
                    <Button
                        key={f}
                        variant={state.filter === f ? 'primary' : 'outline'}
                        onClick={() => dispatch({ type: 'SET_FILTER', payload: f })}
                        className="capitalize"
                    >
                        {f}
                    </Button>
                ))}
            </div>

            <div className="space-y-2">
                {filteredTodos?.length === 0 ? (
                    <div className="text-center text-muted-foreground py-8">No todos found</div>
                ) : (
                    filteredTodos?.map((todo) => (
                        <div
                            key={todo.id}
                            className="flex items-center justify-between p-3 border rounded-lg bg-card shadow-sm"
                        >
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => updateTodo.mutate({ id: todo.id, completed: !todo.completed })}
                                    className={cn(
                                        "w-5 h-5 rounded border flex items-center justify-center transition-colors text-xs font-bold",
                                        todo.completed ? "bg-green-500 border-green-500 text-white" : "border-gray-300 hover:border-gray-400"
                                    )}
                                >
                                    {todo.completed && "✓"}
                                </button>
                                <span className={cn("text-sm", todo.completed && "line-through text-muted-foreground")}>
                                    {todo.title}
                                </span>
                            </div>
                            <Button
                                variant="danger"
                                className="h-8 w-8 px-2"
                                onClick={() => deleteTodo.mutate(todo.id)}
                            >
                                Del
                            </Button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
