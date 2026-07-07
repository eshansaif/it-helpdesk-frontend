import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';

/**
 * Renders a device's flexible JSON `configuration` field as a clean
 * key/value grid instead of raw JSON.
 */
export default function ConfigurationCard({ configuration }) {
  const entries = configuration ? Object.entries(configuration) : [];

  return (
    <Card padding={false}>
      <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4">
        <Cog6ToothIcon className="h-4 w-4 text-gray-400" />
        <h3 className="text-sm font-semibold text-gray-900">Configuration</h3>
      </div>
      {entries.length === 0 ? (
        <EmptyState title="No configuration details" description="Nothing has been recorded for this device yet." />
      ) : (
        <dl className="grid grid-cols-1 divide-y divide-gray-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {entries.map(([key, value]) => (
            <div key={key} className="flex items-center justify-between px-5 py-3 text-sm">
              <dt className="capitalize text-gray-500">{key}</dt>
              <dd className="font-medium text-gray-800">{String(value)}</dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  );
}
