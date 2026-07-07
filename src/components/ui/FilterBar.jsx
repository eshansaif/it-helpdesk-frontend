'use client';

import { FunnelIcon, XCircleIcon } from '@heroicons/react/24/outline';
import Select from './Select';
import { cn } from '@/utils/cn';

/**
 * Renders a row of <Select> filters from a declarative config, plus a
 * "Clear filters" action when any filter is active.
 *
 * filters: [{ key, placeholder, options }]
 * values: { [key]: value }
 * onChange(key, value)
 */
export default function FilterBar({ filters, values, onChange, onClear, className }) {
  const hasActiveFilters = Object.values(values || {}).some(Boolean);

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <span className="hidden items-center gap-1.5 text-sm font-medium text-gray-500 sm:flex">
        <FunnelIcon className="h-4 w-4" />
        Filters
      </span>

      {filters.map((filter) => (
        <div key={filter.key} className="w-40">
          <Select
            value={values?.[filter.key] || ''}
            onChange={(e) => onChange(filter.key, e.target.value)}
            placeholder={filter.placeholder}
            options={filter.options}
          />
        </div>
      ))}

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-red-600"
        >
          <XCircleIcon className="h-4 w-4" />
          Clear
        </button>
      )}
    </div>
  );
}
