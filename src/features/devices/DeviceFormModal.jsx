'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import { DEVICE_TYPES_LIST, DEVICE_STATUS_LIST } from '@/constants/enums';
import { useCreateDevice, useUpdateDevice } from './useDevices';

/**
 * Reusable Create/Edit modal for devices. The flexible `configuration` JSON
 * field is edited as dynamic key/value rows for a friendlier UX than raw
 * JSON, then serialized to an object on submit.
 */
export default function DeviceFormModal({ open, onClose, device }) {
  const isEdit = Boolean(device);
  const createDevice = useCreateDevice();
  const updateDevice = useUpdateDevice();
  const isSubmitting = createDevice.isPending || updateDevice.isPending;
  const [configRows, setConfigRows] = useState([{ key: '', value: '' }]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      deviceType: 'Laptop',
      brand: '',
      model: '',
      serialNumber: '',
      purchaseDate: '',
      warrantyExpiry: '',
      location: '',
      remarks: '',
      status: 'Available',
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        device
          ? {
              deviceType: device.deviceType || 'Laptop',
              brand: device.brand || '',
              model: device.model || '',
              serialNumber: device.serialNumber || '',
              purchaseDate: device.purchaseDate ? device.purchaseDate.slice(0, 10) : '',
              warrantyExpiry: device.warrantyExpiry ? device.warrantyExpiry.slice(0, 10) : '',
              location: device.location || '',
              remarks: device.remarks || '',
              status: device.status || 'Available',
            }
          : {
              deviceType: 'Laptop',
              brand: '',
              model: '',
              serialNumber: '',
              purchaseDate: '',
              warrantyExpiry: '',
              location: '',
              remarks: '',
              status: 'Available',
            }
      );

      const entries = device?.configuration ? Object.entries(device.configuration) : [];
      setConfigRows(entries.length ? entries.map(([key, value]) => ({ key, value: String(value) })) : [{ key: '', value: '' }]);
    }
  }, [open, device, reset]);

  const updateRow = (idx, field, value) => {
    setConfigRows((rows) => rows.map((row, i) => (i === idx ? { ...row, [field]: value } : row)));
  };

  const addRow = () => setConfigRows((rows) => [...rows, { key: '', value: '' }]);
  const removeRow = (idx) => setConfigRows((rows) => rows.filter((_, i) => i !== idx));

  const onSubmit = (values) => {
    const configuration = configRows.reduce((acc, row) => {
      if (row.key.trim()) acc[row.key.trim()] = row.value;
      return acc;
    }, {});

    const payload = { ...values, configuration };
    const onSuccess = () => onClose();

    if (isEdit) {
      updateDevice.mutate({ id: device._id, payload }, { onSuccess });
    } else {
      createDevice.mutate(payload, { onSuccess });
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Device' : 'Add Device'}
      description={isEdit ? 'Update this device\u2019s details.' : 'Register a new IT asset.'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit(onSubmit)} loading={isSubmitting}>
            {isEdit ? 'Save Changes' : 'Create Device'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Device Type"
            required
            options={DEVICE_TYPES_LIST}
            error={errors.deviceType?.message}
            {...register('deviceType', { required: 'Device type is required' })}
          />
          <Select
            label="Status"
            required
            options={DEVICE_STATUS_LIST}
            hint={isEdit ? 'Cannot be set to Assigned manually' : undefined}
            {...register('status', { required: true })}
          />
          <Input label="Brand" {...register('brand')} />
          <Input label="Model" {...register('model')} />
          <Input label="Serial Number" {...register('serialNumber')} />
          <Input label="Location" {...register('location')} />
          <Input label="Purchase Date" type="date" {...register('purchaseDate')} />
          <Input label="Warranty Expiry" type="date" {...register('warrantyExpiry')} />
        </div>

        <Textarea label="Remarks" rows={2} {...register('remarks')} />

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-sm font-medium text-gray-700">Configuration</label>
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              <PlusIcon className="h-3.5 w-3.5" /> Add field
            </button>
          </div>
          <div className="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-3">
            {configRows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  value={row.key}
                  onChange={(e) => updateRow(idx, 'key', e.target.value)}
                  placeholder="Key (e.g. ram)"
                  className="w-1/3 rounded-md border border-gray-300 px-2.5 py-1.5 text-sm focus-ring"
                />
                <input
                  value={row.value}
                  onChange={(e) => updateRow(idx, 'value', e.target.value)}
                  placeholder="Value (e.g. 16GB)"
                  className="flex-1 rounded-md border border-gray-300 px-2.5 py-1.5 text-sm focus-ring"
                />
                <button
                  type="button"
                  onClick={() => removeRow(idx)}
                  className="rounded p-1.5 text-gray-400 hover:bg-gray-200 hover:text-red-600"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
}
