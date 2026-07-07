'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { devicesApi } from './devices.api';
import { getErrorMessage } from '@/utils/errorMessage';

export const useDevicesList = (params) =>
  useQuery({
    queryKey: ['devices', params],
    queryFn: () => devicesApi.list(params),
    placeholderData: (prev) => prev,
  });

export const useDevice = (id) =>
  useQuery({
    queryKey: ['devices', id],
    queryFn: () => devicesApi.getById(id),
    enabled: !!id,
  });

/** Lightweight fetch of all "Available" devices, used in the Assign Device form. */
export const useAvailableDevices = () =>
  useQuery({
    queryKey: ['devices', 'available-for-assignment'],
    queryFn: () => devicesApi.list({ status: 'Available', limit: 100 }),
  });

export const useCreateDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: devicesApi.create,
    onSuccess: () => {
      toast.success('Device created successfully');
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useUpdateDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: devicesApi.update,
    onSuccess: () => {
      toast.success('Device updated successfully');
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useDeleteDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: devicesApi.remove,
    onSuccess: () => {
      toast.success('Device deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
