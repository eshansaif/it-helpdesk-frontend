'use client';

import { useForm } from 'react-hook-form';
import { EnvelopeIcon, LockClosedIcon, LifebuoyIcon } from '@heroicons/react/24/outline';
import { useLogin } from '@/features/auth/useAuth';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: '', password: '' } });

  const onSubmit = (values) => login.mutate(values);

  return (
    <div className="flex min-h-screen">
      {/* Left / brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 p-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <LifebuoyIcon className="h-6 w-6" />
          </div>
          <span className="text-lg font-bold">IT Helpdesk</span>
        </div>

        <div className="relative max-w-md">
          <h1 className="text-3xl font-bold leading-tight">
            Every device, every ticket, one clear view.
          </h1>
          <p className="mt-4 text-brand-100">
            Track employee assets, resolve support tickets faster, and keep your entire office IT
            operation organized in one internal dashboard.
          </p>
        </div>

        <p className="relative text-sm text-brand-200">
          © {new Date().getFullYear()} Office IT Helpdesk & Asset Management System
        </p>
      </div>

      {/* Right / form panel */}
      <div className="flex w-full flex-col items-center justify-center bg-gray-50 px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600">
              <LifebuoyIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">IT Helpdesk</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Welcome back</h2>
          <p className="mt-1.5 text-sm text-gray-500">
            Sign in to manage devices, tickets, and employees.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
            <Input
              label="Email address"
              type="email"
              icon={EnvelopeIcon}
              placeholder="you@office.com"
              required
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
              })}
            />

            <Input
              label="Password"
              type="password"
              icon={LockClosedIcon}
              placeholder="••••••••"
              required
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />

            <Button type="submit" className="w-full" loading={login.isPending}>
              Sign in
            </Button>
          </form>

          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-500 shadow-card">
            <p className="mb-2 font-semibold text-gray-600">Demo credentials</p>
            <p>Admin: admin@office.com / Password@123</p>
            <p>IT Support: support@office.com / Password@123</p>
            <p>Employee: carol@office.com / Password@123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
