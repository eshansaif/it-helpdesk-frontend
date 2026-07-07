'use client';

import { useForm } from 'react-hook-form';
import { LockClosedIcon } from '@heroicons/react/24/outline';
import { useAuthStore } from '@/store/authStore';
import { useChangePassword } from '@/features/auth/useAuth';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import StatusBadge from '@/components/ui/StatusBadge';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { formatDate, formatDateTime } from '@/utils/formatters';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const changePassword = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' } });

  const onSubmit = (values) => {
    changePassword.mutate(
      { currentPassword: values.currentPassword, newPassword: values.newPassword },
      { onSuccess: () => reset() }
    );
  };

  if (!user) return null;

  return (
    <div>
      <PageHeader title="My Profile" description="View your account details and manage your password." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center text-center lg:col-span-1">
          <Avatar name={user.fullName} size="lg" />
          <h3 className="mt-4 text-base font-semibold text-gray-900">{user.fullName}</h3>
          <p className="text-sm text-gray-400">{user.employeeId}</p>
          <div className="mt-3 flex gap-2">
            <StatusBadge value={user.role} />
            <StatusBadge value={user.status} />
          </div>

          <dl className="mt-6 w-full space-y-3 border-t border-gray-100 pt-5 text-left text-sm">
            <Row label="Email" value={user.email} />
            <Row label="Phone" value={user.phone || '—'} />
            <Row label="Department" value={user.department || '—'} />
            <Row label="Designation" value={user.designation || '—'} />
            <Row label="Joined" value={formatDate(user.joiningDate)} />
            <Row label="Last Login" value={formatDateTime(user.lastLogin)} />
          </dl>
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-5 flex items-center gap-2">
            <LockClosedIcon className="h-4 w-4 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Change Password</h3>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4" noValidate>
            <Input
              label="Current Password"
              type="password"
              required
              error={errors.currentPassword?.message}
              {...register('currentPassword', { required: 'Current password is required' })}
            />
            <Input
              label="New Password"
              type="password"
              required
              hint="Minimum 6 characters"
              error={errors.newPassword?.message}
              {...register('newPassword', {
                required: 'New password is required',
                minLength: { value: 6, message: 'Must be at least 6 characters' },
              })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: 'Please confirm your new password',
                validate: (value) => value === watch('newPassword') || 'Passwords do not match',
              })}
            />
            <div className="pt-2">
              <Button type="submit" loading={changePassword.isPending}>
                Update Password
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-medium text-gray-800">{value}</dd>
    </div>
  );
}
