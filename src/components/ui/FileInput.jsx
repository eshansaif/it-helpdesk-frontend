'use client';

import { useRef, useState } from 'react';
import { PaperClipIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { formatBytes } from '@/utils/formatters';
import { cn } from '@/utils/cn';

/**
 * Simple single-file picker used for ticket attachments.
 * Controlled via react-hook-form's `onChange`/`ref` passthrough pattern.
 */
export default function FileInput({ label, hint, error, onChange, accept, className }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState(0);

  const handleChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFileName(file?.name || '');
    setFileSize(file?.size || 0);
    onChange?.(file);
  };

  const clear = () => {
    if (inputRef.current) inputRef.current.value = '';
    setFileName('');
    setFileSize(0);
    onChange?.(null);
  };

  return (
    <div className={cn('w-full', className)}>
      {label && <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>}

      {!fileName ? (
        <label
          className={cn(
            'flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-4 text-sm text-gray-500 transition hover:border-brand-400 hover:bg-brand-50/40',
            error && 'border-red-300'
          )}
        >
          <PaperClipIcon className="h-4 w-4" />
          Click to attach a file
          <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleChange} />
        </label>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm">
          <div className="flex items-center gap-2 truncate">
            <PaperClipIcon className="h-4 w-4 shrink-0 text-gray-400" />
            <span className="truncate text-gray-700">{fileName}</span>
            <span className="shrink-0 text-xs text-gray-400">{formatBytes(fileSize)}</span>
          </div>
          <button
            type="button"
            onClick={clear}
            className="ml-2 rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-gray-500">{hint}</p>
      ) : null}
    </div>
  );
}
