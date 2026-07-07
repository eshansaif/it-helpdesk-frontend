import { getInitials } from '@/utils/formatters';
import { cn } from '@/utils/cn';

const SIZES = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-14 w-14 text-lg',
};

const COLORS = [
  'bg-brand-100 text-brand-700',
  'bg-teal-100 text-teal-700',
  'bg-purple-100 text-purple-700',
  'bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700',
];

const colorFor = (name = '') => {
  const code = name.charCodeAt(0) || 0;
  return COLORS[code % COLORS.length];
};

export default function Avatar({ name = '', size = 'md', className }) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full font-semibold',
        SIZES[size],
        colorFor(name),
        className
      )}
      title={name}
    >
      {getInitials(name) || '?'}
    </div>
  );
}
