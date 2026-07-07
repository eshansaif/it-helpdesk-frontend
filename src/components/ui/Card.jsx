import { cn } from '@/utils/cn';

export default function Card({ children, className, padding = true, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-gray-200 bg-white shadow-card',
        padding && 'p-5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
