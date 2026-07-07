import Spinner from './Spinner';

export default function FullPageSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50">
      <Spinner size="lg" />
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}
