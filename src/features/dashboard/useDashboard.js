'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from './dashboard.api';

export const useAdminDashboard = (enabled = true) =>
  useQuery({
    queryKey: ['dashboard', 'admin'],
    queryFn: dashboardApi.admin,
    enabled,
  });

export const useEmployeeDashboard = (enabled = true) =>
  useQuery({
    queryKey: ['dashboard', 'me'],
    queryFn: dashboardApi.me,
    enabled,
  });
