'use client';

import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const Checkbox = forwardRef(({ label, className, ...props }, ref) => (
  <label className={cn('flex items-center gap-2 text-sm text-gray-700', className)}>
    <input
      ref={ref}
      type="checkbox"
      className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
      {...props}
    />
    {label}
  </label>
));

Checkbox.displayName = 'Checkbox';
export default Checkbox;
