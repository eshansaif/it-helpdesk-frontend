'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { deviceAssignmentsApi } from './deviceAssignments.api';
import { getErrorMessage } from '@/utils/errorMessage';

export const useAssignmentsList = (params) =>
  useQuery({
    queryKey: ['assignments', params],
    queryFn: () => deviceAssignmentsApi.list(params),
    placeholderData: (prev) => prev,
  });

export const useMyDevices = (params) =>
  useQuery({
    queryKey: ['assignments', 'my-devices', params],
    queryFn: () => deviceAssignmentsApi.myDevices(params),
  });

export const useAssignDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deviceAssignmentsApi.assign,
    onSuccess: () => {
      toast.success('Device assigned successfully');
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useReturnDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deviceAssignmentsApi.returnDevice,
    onSuccess: () => {
      toast.success('Device returned successfully');
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
