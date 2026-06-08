import { useEffect, useRef, useState } from 'react';
import { Check, Trash2, Pencil, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <li className="group flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-3 py-3 shadow-sm hover:shadow transition">
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        className={clsx(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-brand-600 bg-brand-600 text-white'
            : 'border-gray-300 bg-white text-transparent hover:border-brand-500'
        )}
      >
        <Check size={14} strokeWidth={3} />
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') commit();
            else if (e.key === 'Escape') cancel();
          }}
          className="flex-1 rounded border border-gray-200 px-2 py-1 text-sm outline-none focus:border-brand-500"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={clsx(
            'flex-1 select-none truncate text-sm',
            todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
        {isEditing ? (
          <button
            onClick={cancel}
            aria-label="Cancel edit"
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={16} />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            aria-label="Edit todo"
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <Pencil size={16} />
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
          className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}
