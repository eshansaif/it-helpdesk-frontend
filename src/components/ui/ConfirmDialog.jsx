'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable confirmation dialog for destructive / important actions
 * (delete employee, delete device, etc.)
 */
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  variant = 'danger',
  loading = false,
}) {
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="flex gap-4">
        <div
          className={
            variant === 'danger'
              ? 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100'
              : 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100'
          }
        >
          <ExclamationTriangleIcon
            className={variant === 'danger' ? 'h-6 w-6 text-red-600' : 'h-6 w-6 text-amber-600'}
          />
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant={variant === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
