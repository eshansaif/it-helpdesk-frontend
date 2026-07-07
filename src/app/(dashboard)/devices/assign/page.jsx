'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { ArrowRightCircleIcon } from '@heroicons/react/24/outline';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Card from '@/components/ui/Card';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import RoleGuard from '@/components/layout/RoleGuard';
import { useAvailableDevices } from '@/features/devices/useDevices';
import { useEmployeesList } from '@/features/employees/useEmployees';
import { useAssignDevice } from '@/features/deviceAssignments/useDeviceAssignments';
import { STAFF_ROLES } from '@/constants/roles';

export default function AssignDevicePage() {
  return (
    <RoleGuard roles={STAFF_ROLES}>
      <Suspense fallback={null}>
        <AssignDeviceContent />
      </Suspense>
    </RoleGuard>
  );
}

function AssignDeviceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedDeviceId = searchParams.get('deviceId') || '';

  const { data: devicesData, isLoading: devicesLoading } = useAvailableDevices();
  const { data: employeesData, isLoading: employeesLoading } = useEmployeesList({
    limit: 100,
    status: 'Active',
    sort: 'fullName',
  });
  const assignDevice = useAssignDevice();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: { device: '', employee: '', remarks: '' } });

  useEffect(() => {
    if (preselectedDeviceId) setValue('device', preselectedDeviceId);
  }, [preselectedDeviceId, setValue]);

  const onSubmit = (values) => {
    assignDevice.mutate(values, {
      onSuccess: (assignment) => router.push(`/devices/${assignment.device._id}`),
    });
  };

  const deviceOptions = (devicesData?.devices || []).map((d) => ({
    value: d._id,
    label: `${d.assetId} — ${d.deviceType} (${d.brand || ''} ${d.model || ''})`.trim(),
  }));

  const employeeOptions = (employeesData?.users || []).map((e) => ({
    value: e._id,
    label: `${e.fullName} — ${e.department || 'No department'}`,
  }));

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        breadcrumb={<Breadcrumb items={[{ label: 'Devices', href: '/devices' }, { label: 'Assign Device' }]} />}
        title="Assign Device"
        description="Assign an available device to an active employee."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Select
            label="Device"
            required
            placeholder={devicesLoading ? 'Loading devices...' : 'Select an available device'}
            options={deviceOptions}
            error={errors.device?.message}
            {...register('device', { required: 'Please select a device' })}
          />

          <Select
            label="Employee"
            required
            placeholder={employeesLoading ? 'Loading employees...' : 'Select an employee'}
            options={employeeOptions}
            error={errors.employee?.message}
            {...register('employee', { required: 'Please select an employee' })}
          />

          <Textarea label="Remarks" placeholder="Optional note about this assignment..." {...register('remarks')} />

          {deviceOptions.length === 0 && !devicesLoading && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700">
              No devices are currently available for assignment.
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <Button type="button" variant="secondary" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" icon={ArrowRightCircleIcon} loading={assignDevice.isPending}>
              Assign Device
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
