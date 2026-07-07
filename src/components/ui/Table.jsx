'use client';

import { ChevronUpIcon, ChevronDownIcon, ChevronUpDownIcon } from '@heroicons/react/24/outline';
import Spinner from './Spinner';
import EmptyState from './EmptyState';
import { cn } from '@/utils/cn';

/**
 * Generic, headless-ish data table.
 *
 * columns: [{ key, header, sortable?, render?(row), className? }]
 * sort: { sortBy, sortDir } ('asc' | 'desc')
 * onSortChange(nextSortBy)
 */
export default function Table({
  columns,
  data = [],
  loading = false,
  sort,
  onSortChange,
  rowKey = '_id',
  onRowClick,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your search or filters.',
}) {
  const renderSortIcon = (col) => {
    if (!col.sortable) return null;
    if (sort?.sortBy !== col.key) {
      return <ChevronUpDownIcon className="h-3.5 w-3.5 text-gray-300" />;
    }
    return sort.sortDir === 'asc' ? (
      <ChevronUpIcon className="h-3.5 w-3.5 text-brand-600" />
    ) : (
      <ChevronDownIcon className="h-3.5 w-3.5 text-brand-600" />
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={cn(
                    'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500',
                    col.sortable && 'cursor-pointer select-none hover:text-gray-700',
                    col.className
                  )}
                  onClick={() => col.sortable && onSortChange?.(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {renderSortIcon(col)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16 text-center">
                  <div className="flex justify-center">
                    <Spinner />
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row[rowKey]}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'transition-colors',
                    onRowClick && 'cursor-pointer hover:bg-gray-50'
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('whitespace-nowrap px-4 py-3.5 text-sm text-gray-700', col.cellClassName)}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
