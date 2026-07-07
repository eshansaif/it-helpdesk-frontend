'use client';

import Link from 'next/link';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';

/**
 * items: [{ label, href? }]  (last item has no href = current page)
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center text-sm text-gray-500" aria-label="Breadcrumb">
      <Link href="/dashboard" className="flex items-center text-gray-400 hover:text-gray-600">
        <HomeIcon className="h-4 w-4" />
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center">
          <ChevronRightIcon className="mx-1.5 h-3.5 w-3.5 text-gray-300" />
          {item.href ? (
            <Link href={item.href} className="hover:text-gray-700">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-gray-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
