'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { ROLES_LIST } from '@/constants/roles';
import { EMPLOYEE_STATUS_LIST } from '@/constants/enums';
import { useCreateEmployee, useUpdateEmployee } from './useEmployees';

/**
 * Single reusable modal used for both Create and Edit — mode is inferred
 * from whether `employee` (existing record) was passed in.
 */
export default function EmployeeFormModal({ open, onClose, employee }) {
  const isEdit = Boolean(employee);
  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  const isSubmitting = createEmployee.isPending || updateEmployee.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      phone: '',
      department: '',
      designation: '',
      joiningDate: '',
      role: 'Employee',
      status: 'Active',
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        employee
          ? {
              fullName: employee.fullName || '',
              email: employee.email || '',
              password: '',
              phone: employee.phone || '',
              department: employee.department || '',
              designation: employee.designation || '',
              joiningDate: employee.joiningDate ? employee.joiningDate.slice(0, 10) : '',
              role: employee.role || 'Employee',
              status: employee.status || 'Active',
            }
          : {
              fullName: '',
              email: '',
              password: '',
              phone: '',
              department: '',
              designation: '',
              joiningDate: '',
              role: 'Employee',
              status: 'Active',
            }
      );
    }
  }, [open, employee, reset]);

  const onSubmit = (values) => {
    const payload = { ...values };
    if (isEdit && !payload.password) delete payload.password;

    const onSuccess = () => {
      onClose();
    };

    if (isEdit) {
      updateEmployee.mutate({ id: employee._id, payload }, { onSuccess });
    } else {
      createEmployee.mutate(payload, { onSuccess });
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Employee' : 'Create Employee'}
      description={isEdit ? 'Update this employee\u2019s details.' : 'Add a new employee to the system.'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit(onSubmit)} loading={isSubmitting}>
            {isEdit ? 'Save Changes' : 'Create Employee'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
        <Input
          label="Full Name"
          required
          error={errors.fullName?.message}
          {...register('fullName', { required: 'Full name is required' })}
        />
        <Input
          label="Email"
          type="email"
          required
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
          })}
        />
        <Input
          label={isEdit ? 'New Password (optional)' : 'Password'}
          type="password"
          required={!isEdit}
          hint={isEdit ? 'Leave blank to keep the current password' : 'Minimum 6 characters'}
          error={errors.password?.message}
          {...register('password', {
            required: isEdit ? false : 'Password is required',
            minLength: { value: 6, message: 'Must be at least 6 characters' },
          })}
        />
        <Input label="Phone" {...register('phone')} />
        <Input label="Department" {...register('department')} />
        <Input label="Designation" {...register('designation')} />
        <Input label="Joining Date" type="date" {...register('joiningDate')} />
        <Select label="Role" required options={ROLES_LIST} {...register('role', { required: true })} />
        <Select
          label="Status"
          required
          options={EMPLOYEE_STATUS_LIST}
          {...register('status', { required: true })}
        />
      </form>
    </Modal>
  );
}
