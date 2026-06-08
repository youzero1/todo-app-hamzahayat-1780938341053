import clsx from 'clsx';
import type { FilterType } from '@/types';

type FilterBarProps = {
  filter: FilterType;
  onChange: (f: FilterType) => void;
  remaining: number;
  onClearCompleted: () => void;
  hasCompleted: boolean;
};

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({ filter, onChange, remaining, onClearCompleted, hasCompleted }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-1 pt-4 text-xs text-gray-500">
      <span>
        {remaining} item{remaining === 1 ? '' : 's'} left
      </span>
      <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={clsx(
              'rounded-md px-3 py-1 text-xs font-medium transition',
              filter === f.key
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className={clsx(
          'rounded-md px-2 py-1 transition',
          hasCompleted ? 'text-gray-600 hover:text-red-600' : 'cursor-not-allowed text-gray-300'
        )}
      >
        Clear completed
      </button>
    </div>
  );
}
