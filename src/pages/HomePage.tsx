import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import type { FilterType, Todo } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos:v1', []);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: uid(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="min-h-full px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-xl">
        <header className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md">
            <ListTodo size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Todos</h1>
            <p className="text-sm text-gray-500">Stay focused. One task at a time.</p>
          </div>
        </header>

        <div className="rounded-2xl border border-gray-100 bg-white/70 p-5 shadow-xl backdrop-blur">
          <TodoInput onAdd={addTodo} />

          <ul className="mt-5 flex flex-col gap-2">
            {filtered.length === 0 ? (
              <li className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 py-10 text-center text-gray-400">
                <CheckCircle2 size={28} className="text-gray-300" />
                <p className="text-sm">
                  {todos.length === 0
                    ? 'No todos yet. Add your first task above!'
                    : `No ${filter} todos.`}
                </p>
              </li>
            ) : (
              filtered.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
            )}
          </ul>

          {todos.length > 0 && (
            <div className="mt-5">
              <FilterBar
                filter={filter}
                onChange={setFilter}
                remaining={remaining}
                onClearCompleted={clearCompleted}
                hasCompleted={hasCompleted}
              />
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Double-click a todo to edit it. Your list is saved in this browser.
        </p>
      </div>
    </div>
  );
}
