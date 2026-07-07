import { cn } from '@/utils/cn';

/**
 * Central mapping of every status/priority/role value in the system to a
 * consistent color scheme, so the same word always looks the same everywhere.
 */
const STYLES = {
  // Employee status
  Active: 'bg-green-50 text-green-700 ring-green-600/20',
  Inactive: 'bg-gray-100 text-gray-600 ring-gray-500/20',
  Resigned: 'bg-red-50 text-red-700 ring-red-600/10',

  // Device status
  Available: 'bg-green-50 text-green-700 ring-green-600/20',
  Assigned: 'bg-blue-50 text-blue-700 ring-blue-700/10',
  Maintenance: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Damaged: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  Disposed: 'bg-gray-100 text-gray-500 ring-gray-500/20',

  // Assignment status
  Returned: 'bg-gray-100 text-gray-600 ring-gray-500/20',

  // Ticket priority
  Low: 'bg-gray-100 text-gray-600 ring-gray-500/20',
  Medium: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  High: 'bg-red-50 text-red-700 ring-red-600/10',

  // Ticket status
  Open: 'bg-blue-50 text-blue-700 ring-blue-700/10',
  'In Progress': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Resolved: 'bg-green-50 text-green-700 ring-green-600/20',
  Closed: 'bg-gray-100 text-gray-600 ring-gray-500/20',

  // Roles
  Admin: 'bg-purple-50 text-purple-700 ring-purple-700/10',
  'IT Support': 'bg-indigo-50 text-indigo-700 ring-indigo-700/10',
  Employee: 'bg-teal-50 text-teal-700 ring-teal-700/10',
};

export default function StatusBadge({ value, className }) {
  if (!value) return null;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
        STYLES[value] || 'bg-gray-100 text-gray-600 ring-gray-500/20',
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {value}
    </span>
  );
}
