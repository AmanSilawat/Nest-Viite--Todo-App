import { TodoForm } from '../components/organisms/TodoForm';
import { TodoList } from '../components/organisms/TodoList';

export const HomePage = () => {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary">Todo App</h1>
      <div className="bg-card rounded-xl shadow-lg p-6 border">
        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
};
