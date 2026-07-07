import Card from '@/components/ui/Card';
import { cn } from '@/utils/cn';

const COLORS = {
  brand: 'bg-brand-50 text-brand-600',
  green: 'bg-green-50 text-green-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
  blue: 'bg-blue-50 text-blue-600',
  gray: 'bg-gray-100 text-gray-600',
};

export default function StatCard({ label, value, icon: Icon, color = 'brand', hint }) {
  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-gray-900">{value}</p>
        {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
      </div>
      <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', COLORS[color])}>
        <Icon className="h-5.5 w-5.5" />
      </div>
    </Card>
  );
}
